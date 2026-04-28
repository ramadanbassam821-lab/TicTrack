"use client"

import { useState, useEffect, useMemo } from "react"
import { Badge } from "@/components/ui/badge"
import {
    CheckCircle2,
    XCircle,
    Clock,
    User,
    Monitor,
    Truck,
    Banknote,
    ChevronDown,
    ChevronUp,
} from "lucide-react"
import { getTickets } from "@/lib/api/tickets"
import type { Ticket } from "@/lib/types"
import { cn } from "@/lib/utils"
import AdminFilterPanel from "@/components/admin/admin-filter-panel"

// ── Settled ticket row ────────────────────────────────────────────────────────
function SettledTicketRow({ ticket, variant }: { ticket: Ticket; variant: "approved" | "rejected" }) {
    const isApproved = variant === "approved"
    return (
        <div className={cn(
            "flex flex-col sm:flex-row sm:items-center gap-4 p-5 rounded-2xl border transition-all duration-200",
            isApproved
                ? "bg-emerald-950/10 border-emerald-900/20 hover:border-emerald-700/30"
                : "bg-rose-950/10 border-rose-900/20 hover:border-rose-700/30"
        )}>
            {/* Color accent bar */}
            <div className={cn(
                "hidden sm:block w-1 self-stretch rounded-full flex-shrink-0",
                isApproved ? "bg-emerald-600" : "bg-rose-700"
            )} />

            {/* Main info */}
            <div className="flex-1 min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-zinc-500">#{ticket.id}</span>
                    <Badge className={cn(
                        "text-[10px] font-black uppercase tracking-wider border-0 px-2 py-0.5",
                        isApproved ? "bg-emerald-600 text-white" : "bg-rose-700 text-white"
                    )}>
                        {isApproved ? "Approved" : "Rejected"}
                    </Badge>
                    <span className="text-[10px] text-zinc-600 font-medium">
                        {new Date(ticket.updatedAt).toLocaleDateString("en-US", {
                            month: "short", day: "numeric", year: "numeric"
                        })}
                    </span>
                </div>
                <p className="text-lg font-black text-white truncate">{ticket.studentName}</p>
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-500 font-medium">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{ticket.studentId}</span>
                    <span className="flex items-center gap-1"><Monitor className="w-3 h-3" />{ticket.deviceType}</span>
                    {ticket.externalRepairCompany && (
                        <span className="flex items-center gap-1"><Truck className="w-3 h-3" />{ticket.externalRepairCompany}</span>
                    )}
                </div>
            </div>

            {/* Right-side detail */}
            <div className="flex-shrink-0 text-right">
                {isApproved && ticket.repairCost !== undefined ? (
                    <div className="flex flex-col items-end gap-1">
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-wider">Authorized Cost</span>
                        <span className="text-2xl font-black text-emerald-400">
                            EGP {ticket.repairCost.toLocaleString()}
                        </span>
                    </div>
                ) : !isApproved && ticket.rejectionReason ? (
                    <div className="max-w-[240px] text-right">
                        <span className="text-[10px] font-black text-rose-600 uppercase tracking-wider block mb-1">Reason</span>
                        <p className="text-xs text-zinc-400 font-medium line-clamp-2 italic">
                            "{ticket.rejectionReason}"
                        </p>
                    </div>
                ) : null}
            </div>
        </div>
    )
}

// ── Collapsible section ───────────────────────────────────────────────────────
function SettledSection({
    title,
    count,
    icon: Icon,
    accentClass,
    borderClass,
    defaultOpen = true,
    children,
}: {
    title: string
    count: number
    icon: React.ElementType
    accentClass: string
    borderClass: string
    defaultOpen?: boolean
    children: React.ReactNode
}) {
    const [open, setOpen] = useState(defaultOpen)
    return (
        <div className={cn("rounded-[2rem] border-2 overflow-hidden", borderClass)}>
            <button
                onClick={() => setOpen(o => !o)}
                className="w-full flex items-center justify-between px-8 py-5 hover:bg-white/5 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className={cn("p-2 rounded-xl", accentClass)}>
                        <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="text-left">
                        <p className="font-black text-white text-base uppercase tracking-tight">{title}</p>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                            {count} ticket{count !== 1 ? "s" : ""}
                        </p>
                    </div>
                </div>
                {open
                    ? <ChevronUp className="w-5 h-5 text-zinc-500" />
                    : <ChevronDown className="w-5 h-5 text-zinc-500" />
                }
            </button>
            {open && (
                <div className="px-8 pb-6 space-y-3 animate-in slide-in-from-top-2 duration-300">
                    {children}
                </div>
            )}
        </div>
    )
}

// ── Main page ─────────────────────────────────────────────────────────────────
export default function ApprovalHistoryPage() {
    const [allSettled, setAllSettled] = useState<Ticket[]>([])

    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<"all" | "approved" | "rejected">("all")
    const [deviceFilter, setDeviceFilter] = useState("all")

    useEffect(() => {
        const loadData = async () => {
            const all = await getTickets()
            const settled = all.filter(
                t => t.approvalStatus === "approved" || t.approvalStatus === "rejected"
            )
            setAllSettled(settled)
        }

        loadData()
        const interval = setInterval(loadData, 3000)
        return () => clearInterval(interval)
    }, [])

    const applyFilters = (list: Ticket[]) => {
        let filtered = list
        if (searchQuery) {
            const lower = searchQuery.toLowerCase()
            filtered = filtered.filter(t =>
                t.studentName.toLowerCase().includes(lower) ||
                t.id.toLowerCase().includes(lower) ||
                t.externalRepairCompany?.toLowerCase().includes(lower)
            )
        }
        if (deviceFilter !== "all") {
            filtered = filtered.filter(t => t.deviceType === deviceFilter)
        }
        return filtered.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    }

    const approvedTickets = useMemo(
        () => applyFilters(allSettled.filter(t => t.approvalStatus === "approved")),
        [allSettled, searchQuery, deviceFilter]
    )
    const rejectedTickets = useMemo(
        () => applyFilters(allSettled.filter(t => t.approvalStatus === "rejected")),
        [allSettled, searchQuery, deviceFilter]
    )

    const visibleApproved = statusFilter === "rejected" ? [] : approvedTickets
    const visibleRejected = statusFilter === "approved" ? [] : rejectedTickets
    const totalVisible = visibleApproved.length + visibleRejected.length

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-white">

            {/* Header */}
            <div className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60">
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-zinc-800/60 rounded-2xl border border-zinc-700/40">
                            <Clock className="w-6 h-6 text-zinc-400" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black tracking-tighter uppercase italic text-white">
                                Decision Archive
                            </h2>
                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mt-0.5">
                                Historic Approval Log
                            </p>
                        </div>

                        {/* Stats pills */}
                        <div className="ml-auto flex items-center gap-2">
                            <span className="px-3 py-1.5 bg-emerald-600/10 border border-emerald-600/20 rounded-xl text-[10px] font-black text-emerald-400 uppercase tracking-wider">
                                {approvedTickets.length} Approved
                            </span>
                            <span className="px-3 py-1.5 bg-rose-600/10 border border-rose-600/20 rounded-xl text-[10px] font-black text-rose-400 uppercase tracking-wider">
                                {rejectedTickets.length} Rejected
                            </span>
                        </div>
                    </div>
                </div>
                <AdminFilterPanel
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusFilterChange={(val) => setStatusFilter(val === "pending" ? "all" : val as "all" | "approved" | "rejected")}
                    deviceFilter={deviceFilter}
                    onDeviceFilterChange={setDeviceFilter}
                />
            </div>

            <main className="p-8 space-y-6 max-w-6xl mx-auto">

                {totalVisible === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-800 rounded-[3rem] bg-zinc-900/20">
                        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                            <Clock className="w-10 h-10 text-zinc-700" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-600 uppercase tracking-tight">No Archive Found</h3>
                        <p className="text-sm text-zinc-700 font-medium mt-1">No historical data matches your filters.</p>
                    </div>
                ) : (
                    <>
                        {/* Approved */}
                        {visibleApproved.length > 0 && (
                            <SettledSection
                                title="Approved Repairs"
                                count={visibleApproved.length}
                                icon={CheckCircle2}
                                accentClass="bg-emerald-600"
                                borderClass="border-emerald-900/20 bg-zinc-900/30"
                                defaultOpen={true}
                            >
                                {visibleApproved.map(ticket => (
                                    <SettledTicketRow key={ticket.id} ticket={ticket} variant="approved" />
                                ))}
                            </SettledSection>
                        )}

                        {/* Rejected */}
                        {visibleRejected.length > 0 && (
                            <SettledSection
                                title="Rejected Requests"
                                count={visibleRejected.length}
                                icon={XCircle}
                                accentClass="bg-rose-700"
                                borderClass="border-rose-900/20 bg-zinc-900/30"
                                defaultOpen={true}
                            >
                                {visibleRejected.map(ticket => (
                                    <SettledTicketRow key={ticket.id} ticket={ticket} variant="rejected" />
                                ))}
                            </SettledSection>
                        )}
                    </>
                )}
            </main>
        </div>
    )
}
