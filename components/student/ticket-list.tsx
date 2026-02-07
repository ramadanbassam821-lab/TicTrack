"use client"

import type React from "react"
import { useState, useEffect, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTickets } from "@/lib/ticket-data"
import type { Ticket, TicketStatus } from "@/lib/types"
import { AlertCircle, CheckCircle2, Wrench, User, Monitor, Calendar, Shield, Edit, RotateCcw, MessageSquare, Info, Clock, Truck, Hash, Settings, Archive, Search, CalendarIcon, ShieldAlert, LayoutGrid, ListFilter, Layers } from "lucide-react"
import TicketIcon from "@/components/it/ticket-icon"
import { Spinner } from "@/components/ui/spinner"
import { cn } from "@/lib/utils"
import { updateTicket } from "@/lib/ticket-data"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"

const workflowStages: { status: TicketStatus; label: string; icon: any }[] = [
  { status: "open", label: "Open", icon: AlertCircle },
  { status: "reopened", label: "Reopened", icon: RotateCcw },
  { status: "in-progress", label: "In Progress", icon: Monitor },
  { status: "waiting-external", label: "Waiting External", icon: Clock },
  { status: "resolved", label: "Resolved", icon: CheckCircle2 },
  { status: "closed", label: "Closed", icon: Archive },
]

const statusConfig: Record<
  TicketStatus,
  { label: string; icon: React.ReactNode; className: string; textColor: string; dotColor: string }
> = {
  open: {
    label: "OPEN / DISPATCHED",
    icon: <AlertCircle className="w-5 h-5 text-red-600" />,
    className: "border-red-600/30 bg-red-50/50 dark:bg-red-950/20 shadow-[0_10px_30px_rgba(239,68,68,0.1)]",
    textColor: "text-red-700 dark:text-red-400",
    dotColor: "bg-red-600",
  },
  reopened: {
    label: "REOPENED",
    icon: <RotateCcw className="w-5 h-5 text-purple-600" />,
    className: "border-purple-600/30 bg-purple-50/50 dark:bg-purple-950/20 shadow-[0_10px_30px_rgba(147,51,234,0.1)]",
    textColor: "text-purple-700 dark:text-purple-400",
    dotColor: "bg-purple-600",
  },
  assigned: {
    label: "ASSIGNED",
    icon: <User className="w-5 h-5 text-orange-600" />,
    className: "border-orange-600/30 bg-orange-50/50 dark:bg-orange-950/20 shadow-[0_10px_30px_rgba(234,88,12,0.1)]",
    textColor: "text-orange-700 dark:text-orange-400",
    dotColor: "bg-orange-600",
  },
  "in-progress": {
    label: "UNDER REPAIR",
    icon: <Wrench className="w-5 h-5 text-zinc-900 dark:text-white" />,
    className: "border-black/20 bg-zinc-50 dark:bg-zinc-900 shadow-[0_10px_30px_rgba(0,0,0,0.15)]",
    textColor: "text-zinc-900 dark:text-white",
    dotColor: "bg-zinc-900 dark:bg-white",
  },
  "waiting-external": {
    label: "EXTERNAL LAB",
    icon: <Shield className="w-5 h-5 text-amber-600" />,
    className: "border-amber-600/20 bg-amber-50/20 dark:bg-amber-950/10",
    textColor: "text-amber-600 dark:text-amber-400",
    dotColor: "bg-amber-600",
  },
  resolved: {
    label: "RESOLVED / READY",
    icon: <CheckCircle2 className="w-5 h-5 text-green-600" />,
    className: "border-green-600/30 bg-green-50/50 dark:bg-green-950/20 shadow-[0_10px_30px_rgba(34,197,94,0.1)]",
    textColor: "text-green-700 dark:text-green-400",
    dotColor: "bg-green-600",
  },
  closed: {
    label: "ARCHIVED",
    icon: <CheckCircle2 className="w-5 h-5 text-zinc-400" />,
    className: "border-zinc-200 bg-zinc-50/50 dark:bg-zinc-900/50 opacity-70",
    textColor: "text-zinc-500",
    dotColor: "bg-zinc-400",
  },
}

interface TicketListProps {
  onEdit: (ticket: Ticket) => void;
}

export default function TicketList({ onEdit }: TicketListProps) {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchId, setSearchId] = useState("")
  const [priorityFilter, setPriorityFilter] = useState<string>("all")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFrom, setDateFrom] = useState<Date | undefined>(undefined)
  const [dateTo, setDateTo] = useState<Date | undefined>(undefined)
  const [tagFilter, setTagFilter] = useState<string>("all")

  useEffect(() => {
    const loadTickets = () => {
      const allTickets = getTickets()
      const sortedTickets = [...allTickets].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      setTickets(sortedTickets)
      setIsLoading(false)
    }

    loadTickets()
    const interval = setInterval(loadTickets, 2000)
    return () => clearInterval(interval)
  }, [])
  const allTags = useMemo(() => {
    const tags = new Set<string>()
    tickets.forEach(t => {
      if (t.tags) t.tags.forEach(tag => tags.add(tag))
    })
    return Array.from(tags).sort()
  }, [tickets])

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      if (searchId && !ticket.id.toLowerCase().includes(searchId.toLowerCase())) return false
      if (priorityFilter !== "all" && ticket.priority !== priorityFilter) return false
      if (categoryFilter !== "all" && ticket.issueCategory !== categoryFilter) return false
      if (statusFilter !== "all" && ticket.status !== statusFilter) return false
      if (tagFilter !== "all" && (!ticket.tags || !ticket.tags.includes(tagFilter))) return false
      const ticketDate = new Date(ticket.createdAt)
      if (dateFrom) {
        if (ticketDate < dateFrom) return false
      }
      if (dateTo) {
        const endDay = new Date(dateTo)
        endDay.setHours(23, 59, 59, 999)
        if (ticketDate > endDay) return false
      }

      return true
    })
  }, [tickets, searchId, priorityFilter, categoryFilter, statusFilter, dateFrom, dateTo, tagFilter])

  const handleReopen = (ticketId: string) => {
    updateTicket(ticketId, { status: "reopened", notes: "Ticket reopened by student." })
  }

  const clearFilters = () => {
    setSearchId("")
    setPriorityFilter("all")
    setCategoryFilter("all")
    setStatusFilter("all")
    setDateFrom(undefined)
    setDateTo(undefined)
    setTagFilter("all")
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-6">
        <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
        <p className="text-xl font-black text-muted-foreground uppercase tracking-widest">Scanning Log Database...</p>
      </div>
    )
  }

  return (
    <div className="space-y-10">
      {}
      <Card className="border-2 rounded-[2.5rem] bg-card overflow-hidden shadow-2xl border-b-8 border-primary/20">
        <CardContent className="p-8">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1 group">
                <Hash className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                <input
                  type="text"
                  placeholder="SEARCH BY DISPATCH ID (e.g. TIC-1234)..."
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full h-16 pl-14 pr-6 bg-muted/30 border-2 border-transparent focus:border-primary/30 focus:bg-white rounded-2xl font-black text-sm uppercase tracking-tight transition-all outline-none"
                />
              </div>
              <Button
                onClick={clearFilters}
                variant="outline"
                className="h-16 px-8 rounded-2xl border-2 font-black uppercase text-xs tracking-widest hover:bg-zinc-100 transition-all gap-3"
              >
                <RotateCcw className="w-4 h-4" />
                System Reset
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <ShieldAlert className="w-3 h-3" /> Priority
                </label>
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="h-14 bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all rounded-xl font-black text-xs uppercase tracking-tight data-[state=open]:border-primary/30">
                    <SelectValue placeholder="ALL PRIORITIES" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-2 shadow-2xl">
                    <SelectItem value="all" className="font-black text-xs uppercase">ALL PRIORITIES</SelectItem>
                    <SelectItem value="critical" className="font-black text-xs uppercase text-red-600">CRITICAL</SelectItem>
                    <SelectItem value="high" className="font-black text-xs uppercase text-orange-600">HIGH</SelectItem>
                    <SelectItem value="medium" className="font-black text-xs uppercase">MEDIUM</SelectItem>
                    <SelectItem value="low" className="font-black text-xs uppercase text-zinc-500">LOW</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <LayoutGrid className="w-3 h-3" /> Category
                </label>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="h-14 bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all rounded-xl font-black text-xs uppercase tracking-tight">
                    <SelectValue placeholder="ALL CATEGORIES" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-2 shadow-2xl">
                    <SelectItem value="all" className="font-black text-xs uppercase">ALL CATEGORIES</SelectItem>
                    <SelectItem value="hardware" className="font-black text-xs uppercase">HARDWARE</SelectItem>
                    <SelectItem value="software" className="font-black text-xs uppercase">SOFTWARE</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <ListFilter className="w-3 h-3" /> Status
                </label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-14 bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all rounded-xl font-black text-xs uppercase tracking-tight">
                    <SelectValue placeholder="ALL STATUSES" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-2 shadow-2xl">
                    <SelectItem value="all" className="font-black text-xs uppercase">ALL STATUSES</SelectItem>
                    <SelectItem value="open" className="font-black text-xs uppercase">OPEN / DISPATCHED</SelectItem>
                    <SelectItem value="reopened" className="font-black text-xs uppercase">REOPENED</SelectItem>
                    <SelectItem value="in-progress" className="font-black text-xs uppercase">UNDER REPAIR</SelectItem>
                    <SelectItem value="waiting-external" className="font-black text-xs uppercase">EXTERNAL LAB</SelectItem>
                    <SelectItem value="resolved" className="font-black text-xs uppercase text-green-600">RESOLVED</SelectItem>
                    <SelectItem value="closed" className="font-black text-xs uppercase text-zinc-500">ARCHIVED</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <Layers className="w-3 h-3" /> System Tags
                </label>
                <Select value={tagFilter} onValueChange={setTagFilter}>
                  <SelectTrigger className="h-14 bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all rounded-xl font-black text-xs uppercase tracking-tight">
                    <SelectValue placeholder="ALL TAGS" />
                  </SelectTrigger>
                  <SelectContent className="rounded-xl border-2 shadow-2xl">
                    <SelectItem value="all" className="font-black text-xs uppercase">ALL TAGS</SelectItem>
                    {allTags.map(tag => (
                      <SelectItem key={tag} value={tag} className="font-black text-xs uppercase">{tag}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <CalendarIcon className="w-3 h-3" /> From Date
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "h-14 w-full justify-start text-left font-black text-xs uppercase tracking-tighter rounded-xl bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all",
                        !dateFrom && "text-muted-foreground"
                      )}
                    >
                      {dateFrom ? format(dateFrom, "PPP") : <span>PICK A DATE</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-2xl border-2 shadow-2xl" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={dateFrom}
                      onSelect={setDateFrom}
                      initialFocus
                      className="rounded-2xl"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {}
              <div className="space-y-3">
                <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-1 flex items-center gap-2">
                  <CalendarIcon className="w-3 h-3" /> To Date
                </label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "h-14 w-full justify-start text-left font-black text-xs uppercase tracking-tighter rounded-xl bg-muted/30 border-2 border-transparent hover:border-border/50 transition-all",
                        !dateTo && "text-muted-foreground"
                      )}
                    >
                      {dateTo ? format(dateTo, "PPP") : <span>PICK A DATE</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 rounded-2xl border-2 shadow-2xl" align="start">
                    <CalendarComponent
                      mode="single"
                      selected={dateTo}
                      onSelect={setDateTo}
                      initialFocus
                      className="rounded-2xl"
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </div>

            <div className="flex items-center justify-between pt-6 border-t border-border/10">
              <div className="flex items-center gap-3">
                <div className="h-1.5 w-1.5 bg-primary rounded-full animate-pulse" />
                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">
                  Terminal Sync: Showing {filteredTickets.length} / {tickets.length} service records
                </span>
              </div>
              {filteredTickets.length < tickets.length && (
                <button
                  onClick={clearFilters}
                  className="text-[10px] font-black text-primary uppercase hover:underline underline-offset-4 tracking-widest"
                >
                  Clear All Directives
                </button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {filteredTickets.length === 0 ? (
        <Card className="border-4 border-dashed border-border/50 bg-muted/20 rounded-[3rem]">
          <CardContent className="py-24">
            <div className="text-center flex flex-col items-center gap-6">
              <div className="w-24 h-24 bg-card rounded-3xl flex items-center justify-center shadow-xl border-2 border-border/50">
                <Search className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-3xl font-black text-foreground tracking-tighter">NO MATCHING DISPATCHES</h2>
              <p className="text-lg text-muted-foreground font-bold max-w-md">
                Try adjusting your search terms or filters to find the ticket you're looking for.
              </p>
              <Button onClick={clearFilters} variant="link" className="font-black text-primary">CLEAR ALL FILTERS</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        filteredTickets.map((ticket, index) => {
          let status = statusConfig[ticket.status] || statusConfig.open
          if (ticket.status === "waiting-external" && ticket.approvalStatus !== 'approved') {
            status = {
              ...statusConfig["waiting-external"],
              label: "WAITING FOR DECISION",
              className: "border-amber-600/20 bg-amber-50/20 dark:bg-amber-950/10 animate-pulse",
              icon: <Clock className="w-5 h-5 text-amber-600" />
            }
          }

          const isClosed = ticket.status === "closed"
          const canEdit = ticket.status === "open"
          const currentStageIndex = workflowStages.findIndex(stage => stage.status === ticket.status)

          return (
            <Card
              key={ticket.id}
              className={cn(
                "border-2 transition-all duration-500 rounded-[2.5rem] overflow-hidden group hover:scale-[1.01] hover:shadow-2xl relative",
                status.className
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {}
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

              <CardContent className="p-10 relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
                  <div className="flex items-center gap-6">
                    <div className="h-20 w-20 bg-black text-white rounded-3xl flex flex-col items-center justify-center shadow-2xl border-b-6 border-white/20">
                      <span className="text-[10px] font-black opacity-60">ID#</span>
                      <span className="text-2xl font-black leading-none">{ticket.id.split('-')[1]}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className={cn("w-3 h-3 rounded-full animate-pulse", status.dotColor)} />
                        <h3 className={cn("text-xs font-black tracking-widest uppercase", status.textColor)}>{status.label}</h3>
                      </div>
                      <div className="text-3xl font-black text-zinc-900 dark:text-white tracking-tighter">
                        Repair Ticket <span className="text-zinc-400 font-bold">#{ticket.id}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <Badge className="h-10 px-5 text-sm font-black bg-white text-black border-2 border-zinc-200 rounded-xl shadow-md uppercase">
                      {ticket.issueCategory}
                    </Badge>
                    <Badge className={cn(
                      "h-10 px-5 text-sm font-black rounded-xl shadow-md uppercase text-white border-0",
                      ticket.priority === 'critical' ? 'bg-red-600 animate-pulse' :
                        ticket.priority === 'high' ? 'bg-red-500' :
                          ticket.priority === 'medium' ? 'bg-black' : 'bg-zinc-400'
                    )}>
                      {ticket.priority} PRIORITY
                    </Badge>

                    {}
                    <div className="flex gap-2 ml-4">
                      {canEdit && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => onEdit(ticket)}
                          className="h-10 rounded-xl border-2 font-black text-xs uppercase gap-2 hover:bg-black hover:text-white transition-all"
                        >
                          <Edit className="w-4 h-4" />
                          Edit
                        </Button>
                      )}
                      {isClosed && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleReopen(ticket.id)}
                          className="h-10 rounded-xl font-black text-xs uppercase gap-2 bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Reopen
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                  <div className="bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5">
                    <div className="p-4 bg-muted rounded-2xl">
                      <Monitor className="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Hardware Fingerprint</p>
                      <p className="text-lg font-black text-foreground truncate max-w-[180px] font-mono">{ticket.deviceMacAddress}</p>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5">
                    <div className="p-4 bg-muted rounded-2xl">
                      <Calendar className="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Submitted On</p>
                      <p className="text-lg font-black text-foreground">{new Date(ticket.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-3xl border-2 border-border/50 shadow-inner flex items-center gap-5 md:col-span-1">
                    <div className="p-4 bg-muted rounded-2xl">
                      <User className="w-8 h-8 text-foreground" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Lead Instructor</p>
                      <p className="text-lg font-black text-foreground">{ticket.instructorName || "UNASSIGNED"}</p>
                    </div>
                  </div>
                </div>

                {}
                {ticket.tags && ticket.tags.length > 0 && (
                  <div className="mb-10 flex flex-wrap gap-2 items-center">
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mr-2">System Tags:</span>
                    {ticket.tags.map(tag => (
                      <span key={tag} className="px-4 py-1.5 bg-black text-white text-[10px] font-black rounded-full shadow-lg shadow-black/10 uppercase tracking-tighter">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {}
                <div className="space-y-6">
                  <div className="bg-white dark:bg-zinc-900 p-8 rounded-[2rem] border-2 border-border/50 shadow-md">
                    <div className="flex items-center gap-3 mb-4">
                      <MessageSquare className="w-6 h-6 text-primary" />
                      <h4 className="text-xl font-black tracking-tight">Technical Report</h4>
                    </div>
                    <p className="text-lg font-bold text-zinc-700 dark:text-zinc-300 leading-relaxed italic">
                      "{ticket.issueDescription}"
                    </p>
                  </div>

                  {ticket.notes && (
                    <div className="bg-red-600 text-white p-8 rounded-[2rem] shadow-[0_20px_40px_rgba(239,68,68,0.3)] relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-6 opacity-10">
                        <Info className="w-16 h-16" />
                      </div>
                      <div className="flex items-center gap-3 mb-4">
                        <Shield className="w-6 h-6 text-zinc-100" />
                        <h4 className="text-xl font-black tracking-tight uppercase">IT COMMAND UPDATE</h4>
                      </div>
                      <p className="text-lg font-black leading-relaxed">
                        {ticket.notes}
                      </p>
                    </div>
                  )}
                </div>

                {}
                {(ticket.status === "waiting-external" || ticket.isExternal) && ticket.approvalStatus === 'approved' && (
                  <div className="mb-10 animate-in fade-in slide-in-from-top-4">
                    <div className="bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/30 dark:to-black rounded-[2rem] border-2 border-amber-200 dark:border-amber-900/50 p-8 shadow-lg shadow-amber-900/10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="p-2.5 bg-amber-500 text-white rounded-xl shadow-lg shadow-amber-500/20">
                          <Truck className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-amber-700 dark:text-amber-500 font-black text-lg">External Logicstics</h4>
                          <p className="text-amber-600/70 dark:text-amber-500/60 text-xs font-bold uppercase tracking-wider">Device is with 3rd party vendor</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-amber-600/70 uppercase tracking-widest flex items-center gap-1.5">
                            <Settings className="w-3 h-3" /> Vendor / Company
                          </label>
                          <p className="text-xl font-black text-amber-900 dark:text-amber-100">
                            {ticket.externalRepairCompany || "Pending Assignment"}
                          </p>
                        </div>
                        <div className="space-y-1">
                          <label className="text-[10px] font-black text-amber-600/70 uppercase tracking-widest flex items-center gap-1.5">
                            <Hash className="w-3 h-3" /> Tracking Reference
                          </label>
                          <p className="text-xl font-black text-amber-900 dark:text-amber-100 font-mono tracking-wider">
                            {ticket.externalTrackingNumber || "---"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {}
                <div className="bg-gradient-to-br from-zinc-50 to-white dark:from-zinc-900/60 dark:to-black/60 border border-zinc-200 dark:border-zinc-800/50 rounded-2xl p-8 mb-10">
                  <div className="flex items-center gap-2 mb-8">
                    <Monitor className="w-4 h-4 text-red-600" />
                    <span className="text-xs font-black text-zinc-500 uppercase tracking-wider">Workflow Status</span>
                  </div>

                  <div className="relative mx-4">
                    {}
                    <div className="absolute top-5 left-0 right-0 h-0.5 bg-zinc-200 dark:bg-zinc-800" />
                    <div
                      className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 transition-all duration-1000 ease-out"
                      style={{ width: `${(currentStageIndex / (workflowStages.length - 1)) * 100}%` }}
                    />

                    {}
                    <div className="relative flex justify-between">
                      {workflowStages.map((stage, index) => {
                        const isActive = index === currentStageIndex
                        const isCompleted = index < currentStageIndex
                        const Icon = stage.icon

                        return (
                          <div key={stage.status} className="flex flex-col items-center gap-3 relative">
                            {}
                            <div className={cn(
                              "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 relative z-10",
                              isActive && "bg-red-600 text-white shadow-lg shadow-red-600/50 animate-pulse scale-110",
                              isCompleted && "bg-white text-black border-2 border-zinc-200 dark:border-transparent",
                              !isActive && !isCompleted && "bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-2 border-zinc-200 dark:border-zinc-700"
                            )}>
                              {isCompleted ? (
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-black" />
                              ) : (
                                <Icon className="w-5 h-5" />
                              )}
                            </div>

                            {}
                            <span className={cn(
                              "text-[10px] font-bold uppercase tracking-wide text-center whitespace-nowrap transition-colors",
                              isActive && "text-red-600 dark:text-red-500",
                              isCompleted && "text-zinc-900 dark:text-white",
                              !isActive && !isCompleted && "text-zinc-400"
                            )}>
                              {stage.label}
                            </span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                </div>
                {ticket.estimatedRepairTime && (
                  <div className="mt-10 pt-8 border-t-2 border-border/20 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-muted-foreground">
                      <Clock className="w-5 h-5" />
                      <span className="text-sm font-black uppercase tracking-widest">Est. Resolution Time:</span>
                    </div>
                    <span className="text-2xl font-black text-primary tracking-tighter uppercase">{ticket.estimatedRepairTime}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          )
        }))}
    </div>
  )
}
