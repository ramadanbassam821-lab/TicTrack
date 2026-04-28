"use client"

import { useState, useMemo, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Bell, Command, Search, ShieldAlert, ChevronDown, Wrench, Activity, Layers } from "lucide-react"
import { cn } from "@/lib/utils"
import LazyTicketCard from "@/components/it/lazy-ticket-card"
import DashboardOverview from "@/components/it/dashboard-overview"
import { getTickets } from "@/lib/api/tickets"
import { getDashboardStats } from "@/lib/api/analytics"
import type { Ticket } from "@/lib/types"
import { requestNotificationPermission } from "@/lib/notification"
import { Spinner } from "@/components/ui/spinner"
import ITSidebar from "@/components/it/it-sidebar"
import ProtocolCanvas from "@/components/it/protocol-canvas"
import ExportTicketsModal from "@/components/it/export-tickets-modal"
import ITFilterPanel from "@/components/it/it-filter-panel"
import { RefreshCcw, Download } from "lucide-react"
import { ModeToggle } from "@/components/mode-toggle"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button"
import { GreetingBanner } from "@/components/ui/greeting-banner"
import { WelcomeScreen } from "@/components/ui/welcome-screen"

const OVERDUE_THRESHOLD = 15 * 60 * 1000

export default function ITDashboard() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [activeTab, setActiveTab] = useState("overview")
  const [refreshKey, setRefreshKey] = useState(0)
  const [isInitialLoading, setIsInitialLoading] = useState(true)
  const [hasNotificationPermission, setHasNotificationPermission] = useState(false)
  const [showNotificationPrompt, setShowNotificationPrompt] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [showExportModal, setShowExportModal] = useState(false)
  const [viewMode, setViewMode] = useState<"feed" | "protocols">("feed")
  const [statusCounts, setStatusCounts] = useState({
    all: 0, open: 0, "in-progress": 0, "waiting-external": 0, resolved: 0, closed: 0, overdue: 0, reopened: 0, "waiting-external-approved": 0
  })

  const [searchQuery, setSearchQuery] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [gradeFilter, setGradeFilter] = useState("all")
  const [departmentFilter, setDepartmentFilter] = useState("all")
  const [tagFilter, setTagFilter] = useState("all")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })
  const [groupBy, setGroupBy] = useState("none")
  const [sortOrder, setSortOrder] = useState("newest")

  const notifiedTicketIds = useRef<Set<string>>(new Set())

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    const loadTicketsData = async () => {
      const data = await getTickets()
      setTickets(data)
      setIsInitialLoading(false)
      // Compute approved external count from tickets
      setStatusCounts(prev => ({
        ...prev,
        "waiting-external-approved": data.filter(t => t.status === "waiting-external" && t.approvalStatus === "approved").length
      }))
    }
    loadTicketsData()

    // Fetch analytics from backend
    const fetchAnalytics = async () => {
      try {
        const stats = await getDashboardStats()
        if (stats) {
          setStatusCounts({
            all: stats.totalTickets,
            open: stats.byStatus.open || 0,
            reopened: stats.byStatus.reopened || 0,
            "in-progress": stats.byStatus["in-progress"] || 0,
            "waiting-external": stats.byStatus["waiting-external"] || 0,
            resolved: stats.byStatus.resolved || 0,
            closed: stats.byStatus.closed || 0,
            overdue: stats.overdueCount || 0,
            "waiting-external-approved": 0 // will be computed from tickets below
          })
        }
      } catch (error) {
        console.error('Failed to fetch analytics:', error)
      }
    }
    fetchAnalytics()

    // Refresh analytics every 30 seconds
    const analyticsInterval = setInterval(fetchAnalytics, 30000)
    return () => clearInterval(analyticsInterval)
  }, [])

  useEffect(() => {
    if (isInitialLoading) return

    const checkOverdueAndNotify = (currentTickets: Ticket[]) => {
      if (!("Notification" in window) || Notification.permission !== "granted") return

      const now = Date.now()
      const newOverdueTickets = currentTickets.filter(t => {
        const startTime = (t.status === "reopened" && t.reopenedAt)
          ? new Date(t.reopenedAt).getTime()
          : new Date(t.createdAt).getTime();

        const isOverdue = now - startTime > OVERDUE_THRESHOLD
        const isActive = t.status === "open" || t.status === "reopened"
        const notNotified = !notifiedTicketIds.current.has(t.id)
        return isOverdue && isActive && notNotified
      })

      if (newOverdueTickets.length > 0) {
        newOverdueTickets.forEach(t => {
          new Notification("Overdue Ticket Alert", {
            body: `Ticket ${t.id} has been waiting for more than 15 minutes!`,
            icon: "/favicon.ico"
          })
          notifiedTicketIds.current.add(t.id)
        })
      }
    }

    const interval = setInterval(async () => {
      const currentTickets = await getTickets()
      setTickets(currentTickets)
      setRefreshKey((prev) => prev)
      checkOverdueAndNotify(currentTickets)
    }, 5000)

    return () => clearInterval(interval)
  }, [isInitialLoading])

  useEffect(() => {
    if (isMounted && typeof window !== "undefined" && "Notification" in window) {
      const permission = Notification.permission
      setHasNotificationPermission(permission === "granted")
      setShowNotificationPrompt(permission !== "granted")
    }
  }, [isMounted])

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission()
    setHasNotificationPermission(granted)
    setShowNotificationPrompt(false)
  }

  const isOverdue = (ticket: Ticket) => {
    const startTime = (ticket.status === "reopened" && ticket.reopenedAt)
      ? new Date(ticket.reopenedAt).getTime()
      : new Date(ticket.createdAt).getTime();

    return (
      (Date.now() - startTime > OVERDUE_THRESHOLD) &&
      (ticket.status === "open" || ticket.status === "reopened")
    )
  }

  const filteredTickets = useMemo(() => {
    let list = [...tickets]

    if (activeTab === "overdue") {
      list = list.filter(isOverdue)
    } else if (activeTab === "waiting-external-approved") {
      list = list.filter(t => t.status === "waiting-external" && t.approvalStatus === "approved")
    } else if (activeTab === "all") {
      const validStatuses = ["open", "in-progress", "waiting-external", "resolved", "closed", "reopened"]
      list = list.filter(t => validStatuses.includes(t.status))
    } else if (activeTab !== "overview" && activeTab !== "overdue" && activeTab !== "all") {
      list = list.filter(t => t.status === activeTab)
    }

    if (searchQuery) {
      const query = searchQuery.trim().toLowerCase()
      list = list.filter(t =>
        t.id.toLowerCase().includes(query) ||
        t.studentName.toLowerCase().includes(query) ||
        (t.studentEmail || '').toLowerCase().includes(query) ||
        (t.issueDescription || '').toLowerCase().includes(query) ||
        (t.deviceMacAddress || '').toLowerCase().includes(query) ||
        (t.studentId || '').toLowerCase().includes(query) ||
        (t.externalTrackingNumber || '').toLowerCase().includes(query)
      )
    }

    if (priorityFilter !== "all") {
      list = list.filter(t => t.priority === priorityFilter)
    }

    if (categoryFilter !== "all") {
      list = list.filter(t => (t.issueCategory || "").toLowerCase() === categoryFilter.toLowerCase())
    }

    if (gradeFilter !== "all") {
      list = list.filter(t => (t.year || "").toLowerCase() === gradeFilter.toLowerCase())
    }

    if (tagFilter !== "all") {
      list = list.filter(t => (t.tags || []).some(tag => tag.toLowerCase().includes(tagFilter.toLowerCase())))
    }

    if (dateRange.from) {
      const startDay = new Date(dateRange.from)
      startDay.setHours(0, 0, 0, 0)

      const endDay = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from)
      endDay.setHours(23, 59, 59, 999)

      list = list.filter(t => {
        const date = new Date(t.createdAt)
        return date >= startDay && date <= endDay
      })
    }

    return list.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB
    })
  }, [tickets, activeTab, searchQuery, priorityFilter, categoryFilter, gradeFilter, tagFilter, dateRange, sortOrder])

  const handleTicketUpdate = async () => {
    const data = await getTickets()
    setTickets(data)
    setRefreshKey((prev) => prev)
    // Re-sync the approved external count
    setStatusCounts(prev => ({
      ...prev,
      "waiting-external-approved": data.filter(t => t.status === "waiting-external" && t.approvalStatus === "approved").length
    }))
  }

  // Status counts are now fetched from backend analytics (see useEffect above)
  // This improves performance by avoiding client-side calculations

  const resetFilters = () => {
    setSearchQuery("")
    setPriorityFilter("all")
    setCategoryFilter("all")
    setGradeFilter("all")
    setTagFilter("all")
    setDateRange({ from: undefined, to: undefined })
    setGroupBy("none")
    setSortOrder("newest")
  }

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      <WelcomeScreen />
      { }
      <ITSidebar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        statusCounts={statusCounts}
      />

      { }
      <main id="it-main-scroll-container" className="flex-1 flex flex-col min-w-0 bg-background relative overflow-y-auto custom-scrollbar">
        <ScrollToTopButton scrollContainerSelector="#it-main-scroll-container" />
        { }
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-red-900/5 rounded-full blur-[120px] pointer-events-none" />

        { }
        <header className="px-8 py-6 border-b border-border/50 flex flex-col gap-6 backdrop-blur-md bg-background/40 relative z-20">
          <GreetingBanner />
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-600/10 rounded-2xl border border-red-600/20">
                <Command className="w-6 h-6 text-red-500" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-black tracking-tighter uppercase italic">
                  {activeTab === 'overview' ? 'Management Dashboard' :
                    activeTab === 'overdue' ? 'Overdue Feed' :
                      activeTab === 'all' ? 'All Tickets Feed' :
                        activeTab === 'waiting-external-approved' ? 'Approved External Repairs' :
                          `All Tickets / ${activeTab.replace('-', ' ')}`}
                </h2>
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                  Live System Pulse / {tickets.length} Registered Tickets
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={handleTicketUpdate}
              className="h-12 px-6 rounded-xl border-2 border-border bg-muted/50 font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:border-red-600 hover:text-white transition-all gap-3"
            >
              <RefreshCcw className="w-5 h-5" />
              Sync Stream
            </Button>

            <div className="flex p-1 bg-muted rounded-2xl border-2 border-border gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("feed")}
                className={cn(
                  "h-10 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all gap-3",
                  viewMode === 'feed' ? "bg-background text-foreground" : "text-muted-foreground hover:bg-background/50"
                )}
              >
                <Search className="w-4 h-4" />
                Tickets Feed
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setViewMode("protocols")}
                className={cn(
                  "h-10 px-6 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all gap-3",
                  viewMode === 'protocols' ? "bg-red-600 text-white shadow-red-600/20" : "text-muted-foreground hover:bg-red-600/10 hover:text-red-500"
                )}
              >
                <Layers className="w-4 h-4" />
                Protocol Canvas
              </Button>
            </div>

            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowExportModal(true)}
              className="h-12 px-6 rounded-xl border-2 border-border bg-muted/50 font-black text-xs uppercase tracking-widest hover:bg-green-600 hover:border-green-600 hover:text-white transition-all gap-3"
            >
              <Download className="w-5 h-5" />
              Export Data
            </Button>

            {showNotificationPrompt && (
              <Button
                variant="outline"
                size="icon"
                onClick={handleEnableNotifications}
                className="w-12 h-12 rounded-xl border-2 border-border bg-muted/50 hover:bg-red-600 hover:border-red-600 text-muted-foreground hover:text-white transition-all"
              >
                <Bell className="w-5 h-5" />
              </Button>
            )}
            <div className="h-12 w-[1px] bg-border/50 mx-2" />
            <ModeToggle />
          </div>
        </header>

        { }
        <div className="flex-1 p-8 relative z-10">
          <div className="max-w-7xl mx-auto space-y-10">

            {viewMode === 'protocols' && (
              <ProtocolCanvas onUpdate={handleTicketUpdate} />
            )}

            {viewMode === 'feed' && (
              <>
                <div className="animate-in fade-in slide-in-from-top-4 duration-500">
                  <ITFilterPanel
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    priorityFilter={priorityFilter}
                    onPriorityFilterChange={setPriorityFilter}
                    categoryFilter={categoryFilter}
                    onCategoryFilterChange={setCategoryFilter}
                    gradeFilter={gradeFilter}
                    onGradeFilterChange={setGradeFilter}
                    tagFilter={tagFilter}
                    onTagFilterChange={setTagFilter}
                    dateRange={dateRange}
                    onDateRangeChange={setDateRange}
                    onReset={resetFilters}
                    groupBy={groupBy}
                    onGroupByChange={setGroupBy}
                    sortOrder={sortOrder}
                    onSortOrderChange={setSortOrder}
                  />
                </div>

                {activeTab === "overview" ? (
                  <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                    <DashboardOverview tickets={filteredTickets} />
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <ShieldAlert className="w-6 h-6 text-red-500" />
                        <h3 className="text-xl font-black tracking-tight uppercase italic">{filteredTickets.length} Active Tickets</h3>
                      </div>
                    </div>

                    {isInitialLoading ? (
                      <div className="flex flex-col items-center justify-center py-32 gap-6">
                        <div className="w-16 h-16 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin" />
                        <p className="font-black text-muted-foreground uppercase tracking-[0.3em]">Decrypting Data Streams...</p>
                      </div>
                    ) : filteredTickets.length === 0 ? (
                      <div className="text-center py-32 bg-muted/20 border-2 border-dashed border-border rounded-[3rem] animate-pulse">
                        <Search className="w-16 h-16 text-muted-foreground/30 mx-auto mb-6" />
                        <p className="text-2xl font-black text-muted-foreground uppercase tracking-tighter">No matching signatures found</p>
                        <p className="text-sm font-bold text-muted-foreground/60 mt-2 uppercase tracking-widest">Adjust your filters to scan broader sectors</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-12">
                        {(() => {
                          const grouped = groupBy === "none"
                            ? { "ACTIVE SIGNALS": filteredTickets }
                            : filteredTickets.reduce((acc, t) => {
                              let key = ""
                              if (groupBy === "status") key = t.status.toUpperCase().replace("-", " ")
                              else if (groupBy === "priority") key = `${(t.priority || "medium").toUpperCase()} THREAT LEVEL`
                              else if (groupBy === "grade") key = `${t.year.toUpperCase()} SEGMENT`
                              else if (groupBy === "time_horizon") {
                                const date = new Date(t.createdAt)
                                const now = new Date()
                                const diffTime = Math.abs(now.getTime() - date.getTime())
                                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

                                if (diffDays <= 1) key = "TODAY"
                                else if (diffDays <= 2) key = "YESTERDAY"
                                else if (diffDays <= 7) key = "THIS WEEK"
                                else if (diffDays <= 30) key = "THIS MONTH"
                                else key = "OLDER ARCHIVES"
                              }

                              if (!acc[key]) acc[key] = []
                              acc[key].push(t)
                              return acc
                            }, {} as Record<string, typeof filteredTickets>)

                          return Object.entries(grouped).map(([group, tickets]) => (
                            <Collapsible key={group} defaultOpen={false} className="space-y-4">
                              {groupBy !== "none" && (
                                <CollapsibleTrigger className="flex items-center gap-4 w-full group/trigger hover:opacity-80 transition-opacity">
                                  <div className="h-4 w-1 bg-red-600 rounded-full" />
                                  <h3 className="text-sm font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-3">
                                    {group}
                                    <span className="text-[10px] text-muted-foreground/60 font-black px-2 py-0.5 bg-muted border border-border rounded-full">
                                      {tickets.length} SIGNATURES
                                    </span>
                                  </h3>
                                  <div className="flex-1 h-[1px] bg-gradient-to-r from-border to-transparent" />
                                  <ChevronDown className="w-5 h-5 text-muted-foreground transition-transform duration-300 group-data-[state=open]/trigger:rotate-180" />
                                </CollapsibleTrigger>
                              )}

                              <CollapsibleContent className="space-y-8 data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
                                <div className="grid grid-cols-1 gap-6 pt-4">
                                  {tickets.map((ticket, index) => (
                                    <div key={ticket.id} className="animate-in fade-in slide-in-from-right-8 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                                      <LazyTicketCard ticket={ticket} onUpdate={handleTicketUpdate} />
                                    </div>
                                  ))}
                                </div>
                              </CollapsibleContent>

                              {groupBy === "none" && (
                                <div className="grid grid-cols-1 gap-6">
                                  {tickets.map((ticket, index) => (
                                    <div key={ticket.id} className="animate-in fade-in slide-in-from-right-8 duration-500" style={{ animationDelay: `${index * 50}ms` }}>
                                      <LazyTicketCard ticket={ticket} onUpdate={handleTicketUpdate} />
                                    </div>
                                  ))}
                                </div>
                              )}
                            </Collapsible>
                          ))
                        })()}
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>


      <ExportTicketsModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        tickets={filteredTickets}
      />
    </div >
  )
}
