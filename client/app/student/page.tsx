"use client"
import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, Plus, TicketIcon, Wrench, ArrowLeft } from "lucide-react"
import TicketList from "@/components/student/ticket-list"
import CommonIssues from "@/components/student/common-issues"
import type { Ticket } from "@/lib/types"
import TicketForm from "@/components/student/ticket-form"

import StudentSidebar from "@/components/student/student-sidebar"
import StudentFilterPanel from "@/components/student/student-filter-panel"
import { useEffect } from "react"
import { getTickets } from "@/lib/api/tickets"
import { ModeToggle } from "@/components/mode-toggle"
import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button"
import { GreetingBanner } from "@/components/ui/greeting-banner"
import { WelcomeScreen } from "@/components/ui/welcome-screen"
import { useI18n } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useRouter } from "next/navigation"
import TicketFilterChips, { type TicketChipStatus } from "@/components/ticket-filter-chips"

export default function StudentPortal() {
  const { t } = useI18n()
  const router = useRouter()
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null)
  const [activeTab, setActiveTab] = useState("tickets")
  const [loadError, setLoadError] = useState("")

  // Filter State
  const [searchId, setSearchId] = useState("")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [tagFilter, setTagFilter] = useState("all")
  const [groupBy, setGroupBy] = useState("none")
  const [sortOrder, setSortOrder] = useState("newest")
  const [dateRange, setDateRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: undefined,
    to: undefined,
  })

  useEffect(() => {
    if (localStorage.getItem("currentUser") === "student@it.com") {
      localStorage.setItem("studentRole", "student")
    }
    if (localStorage.getItem("currentUser") === "student@it.com") {
      // Students are allowed only on the student portal.
    }
  }, [])

  useEffect(() => {
    const loadTickets = async () => {
      try {
        const data = await getTickets()
        setTickets(data)
        setLoadError("")
      } catch {
        setLoadError(t("refreshFailed"))
      } finally {
        setIsLoading(false)
      }
    }
    loadTickets()
    const interval = setInterval(loadTickets, 5000) // Increased interval for backend efficiency
    return () => clearInterval(interval)
  }, [t])

  const allTags = useMemo(() => {
    const tags = new Set<string>()
    tickets.forEach(t => {
      if (t.tags) t.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [tickets])

  const filteredTickets = useMemo(() => {
    let result = tickets.filter(ticket => {
      if (searchId) {
        const query = searchId.toLowerCase()
        const matchesId = ticket.id.toLowerCase().includes(query)
        const matchesDesc = ticket.issueDescription.toLowerCase().includes(query)
        if (!matchesId && !matchesDesc) return false
      }
      if (priorityFilter !== "all" && ticket.priority !== priorityFilter) return false
      if (categoryFilter !== "all" && (ticket.issueCategory || "").toLowerCase() !== categoryFilter.toLowerCase()) return false
      if (statusFilter === "resolved") {
        if (ticket.status !== "resolved" && ticket.status !== "closed") return false
      } else if (statusFilter !== "all" && ticket.status !== statusFilter) {
        return false
      }
      if (tagFilter !== "all" && (!ticket.tags || !ticket.tags.includes(tagFilter))) return false

      if (dateRange.from) {
        const ticketDate = new Date(ticket.createdAt)
        const startDay = new Date(dateRange.from)
        startDay.setHours(0, 0, 0, 0)

        const endDay = dateRange.to ? new Date(dateRange.to) : new Date(dateRange.from)
        endDay.setHours(23, 59, 59, 999)

        if (ticketDate < startDay || ticketDate > endDay) return false
      }

      return true
    })

    return result.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime()
      const dateB = new Date(b.createdAt).getTime()
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB
    })
  }, [tickets, searchId, priorityFilter, categoryFilter, statusFilter, tagFilter, dateRange, sortOrder])

  const clearFilters = () => {
    setSearchId("")
    setPriorityFilter("all")
    setCategoryFilter("all")
    setStatusFilter("all")
    setTagFilter("all")
    setDateRange({ from: undefined, to: undefined })
    setGroupBy("none")
    setSortOrder("newest")
  }

  const handleLogout = () => {
    localStorage.removeItem("currentUser")
    router.push("/")
  }

  const handleCloseEdit = () => {
    setEditingTicket(null)
  }

  const initialData = useMemo(() => {
    if (!editingTicket) return undefined
    return {
      studentName: editingTicket.studentName,
      year: editingTicket.year as any,
      classYear: editingTicket.classYear,
      instructorName: editingTicket.instructorName,
      deviceType: editingTicket.deviceType as any,
      deviceMacAddress: editingTicket.deviceMacAddress,
      issueCategory: editingTicket.issueCategory,
      issueDescription: editingTicket.issueDescription,
      priority: editingTicket.priority as any,
      tags: editingTicket.tags || [],
    }
  }, [editingTicket])

  if (editingTicket) {
    return (
      <div className="min-h-screen bg-muted/30 relative overflow-x-hidden">
        { }
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl opacity-50 translate-y-[-50%]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl opacity-50 translate-y-[50%]" />
        </div>

        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseEdit}
                className="hover:bg-muted rounded-full w-10 h-10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex-1">
                <h1 className="text-xl font-bold text-foreground">{t("editTicket")}</h1>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">{t("updateDispatch")} #{editingTicket.id}</p>
              </div>
              <ModeToggle />
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-none">
          <TicketForm
            onTicketCreated={handleCloseEdit}
            editingTicketId={editingTicket.id}
            initialData={initialData}
          />
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <WelcomeScreen />
      <StudentSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main id="main-scroll-container" className="flex-1 overflow-y-auto custom-scrollbar relative">
        <ScrollToTopButton scrollContainerSelector="#main-scroll-container" />
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6">
            <GreetingBanner />
            <div className="flex items-center justify-between gap-6">
              <div>
                <p className="mb-1 text-xs font-medium text-muted-foreground">
                  {t("student")} /                   {activeTab === 'tickets' ? t("myTickets") : t("commonIssues")}
                </p>
                <h1 className="text-2xl font-bold text-foreground">
                  {activeTab === 'tickets' ? t("myTickets") : t("commonIssues")}
                </h1>
              </div>
              <div className="flex items-center gap-2 sm:gap-4">
                <LanguageSwitcher />
                <Link href="/student/new-ticket">
                  <Button className="h-11 gap-2 rounded-xl px-4 sm:px-6">
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">{t("createTicket")}</span>
                    <span className="sm:hidden">{t("create")}</span>
                  </Button>
                </Link>
                <ModeToggle />
              </div>
            </div>
          </div>
        </header>

        <div className="w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
          {loadError && (
            <div role="alert" className="mb-6 flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
              <p className="text-destructive">{loadError}</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.reload()}
              >
                {t("tryAgain")}
              </Button>
            </div>
          )}
          {activeTab !== 'common-issues' && (
            <div className="mb-4 flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <TicketFilterChips
                value={statusFilter as TicketChipStatus}
                onChange={(value) => setStatusFilter(value)}
                counts={{
                  all: tickets.length,
                  open: tickets.filter((ticket) => ticket.status === "open").length,
                  "in-progress": tickets.filter((ticket) => ticket.status === "in-progress").length,
                  resolved: tickets.filter((ticket) => ticket.status === "resolved" || ticket.status === "closed").length,
                }}
              />
              <div className="hidden text-sm text-muted-foreground sm:block">
                {filteredTickets.length} of {tickets.length} tickets
              </div>
            </div>
          )}
          {activeTab !== 'common-issues' && (
            <StudentFilterPanel
              searchId={searchId}
              onSearchIdChange={setSearchId}
              priorityFilter={priorityFilter}
              onPriorityFilterChange={setPriorityFilter}
              categoryFilter={categoryFilter}
              onCategoryFilterChange={setCategoryFilter}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              tagFilter={tagFilter}
              onTagFilterChange={setTagFilter}
              dateRange={dateRange}
              onDateRangeChange={setDateRange}
              allTags={allTags}
              onReset={clearFilters}
              filteredCount={filteredTickets.length}
              totalCount={tickets.length}
              groupBy={groupBy}
              onGroupByChange={setGroupBy}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
            />
          )}

          {activeTab === 'tickets' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <TicketList
                filteredTickets={filteredTickets}
                onEdit={(ticket) => setEditingTicket(ticket)}
                groupBy={groupBy}
                isLoading={isLoading}
              />
            </div>
          )}

          {activeTab === 'common-issues' && (
            <CommonIssues />
          )}
        </div>
      </main>
    </div>
  )
}

