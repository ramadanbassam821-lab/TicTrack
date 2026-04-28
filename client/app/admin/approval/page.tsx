"use client"

import { useState, useEffect, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    CheckCircle2,
    XCircle,
    Clock,
    User,
    Monitor,
    AlertTriangle,
    Truck,
    Banknote,
} from "lucide-react"
import { getTickets, updateTicket } from "@/lib/api/tickets"
import type { Ticket } from "@/lib/types"
import { cn } from "@/lib/utils"
import AdminFilterPanel from "@/components/admin/admin-filter-panel"

export default function AwaitingApprovalPage() {
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [loading, setLoading] = useState(true)

    const [searchQuery, setSearchQuery] = useState("")
    const [deviceFilter, setDeviceFilter] = useState("all")

    const [rejectingTicket, setRejectingTicket] = useState<Ticket | null>(null)
    const [rejectionReason, setRejectionReason] = useState(
        "Due to unavailable student financials, this repair request cannot be approved at this time. Please contact the Bursar's office."
    )

    const [approvingTicket, setApprovingTicket] = useState<Ticket | null>(null)
    const [repairCost, setRepairCost] = useState("")

    useEffect(() => {
        const loadData = async () => {
            const all = await getTickets()
            const pending = all
                .filter(t => (t.status === "waiting-external" || t.isExternal) && t.status !== "closed" && t.status !== "resolved")
                .map(t => ({ ...t, approvalStatus: t.approvalStatus || "pending" as const }))
                .filter(t => t.approvalStatus === "pending")
            setTickets(pending)
            setLoading(false)
        }

        loadData()
        const interval = setInterval(loadData, 3000)
        return () => clearInterval(interval)
    }, [])

    const filteredTickets = useMemo(() => {
        let list = tickets
        if (searchQuery) {
            const lower = searchQuery.toLowerCase()
            list = list.filter(t =>
                t.studentName.toLowerCase().includes(lower) ||
                t.id.toLowerCase().includes(lower) ||
                t.externalRepairCompany?.toLowerCase().includes(lower)
            )
        }
        if (deviceFilter !== "all") {
            list = list.filter(t => t.deviceType === deviceFilter)
        }
        return list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    }, [tickets, searchQuery, deviceFilter])

    const handleApproveSubmit = async () => {
        if (approvingTicket && repairCost) {
            await updateTicket(approvingTicket.id, {
                approvalStatus: "approved",
                repairCost: parseFloat(repairCost) || 0
            })
            setApprovingTicket(null)
            setRepairCost("")
        }
    }

    const handleRejectSubmit = async () => {
        if (rejectingTicket && rejectionReason) {
            await updateTicket(rejectingTicket.id, {
                approvalStatus: "rejected",
                rejectionReason: rejectionReason
            })
            setRejectingTicket(null)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-white">

            {/* Header */}
            <div className="sticky top-0 z-40 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/60">
                <div className="p-8 pb-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-amber-600/10 rounded-2xl border border-amber-600/20">
                            <Truck className="w-6 h-6 text-amber-500" />
                        </div>
                        <div>
                            <h2 className="text-3xl font-black tracking-tighter uppercase italic text-white">
                                Pending Verifications
                            </h2>
                            <p className={cn(
                                "text-[10px] font-black uppercase tracking-[0.3em] mt-0.5",
                                tickets.length > 0 ? "text-amber-500 animate-pulse" : "text-zinc-500"
                            )}>
                                {tickets.length > 0
                                    ? `${tickets.length} action${tickets.length !== 1 ? "s" : ""} required`
                                    : "All requests processed"}
                            </p>
                        </div>
                    </div>
                </div>
                <AdminFilterPanel
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter="pending"
                    onStatusFilterChange={() => { }}
                    deviceFilter={deviceFilter}
                    onDeviceFilterChange={setDeviceFilter}
                    showStatusFilter={false}
                />
            </div>

            <main className="p-8 space-y-4 max-w-6xl mx-auto">

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-800 rounded-[3rem]">
                        <div className="w-12 h-12 border-4 border-amber-600/30 border-t-amber-600 rounded-full animate-spin mb-4" />
                        <p className="text-xs font-black text-zinc-600 uppercase tracking-widest">Loading requests...</p>
                    </div>
                ) : filteredTickets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-800 rounded-[3rem] bg-zinc-900/20">
                        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                            <CheckCircle2 className="w-10 h-10 text-zinc-700" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-600 uppercase tracking-tight">All Clear</h3>
                        <p className="text-sm text-zinc-700 font-medium mt-1">No pending financial approvals.</p>
                    </div>
                ) : (
                    filteredTickets.map(ticket => (
                        <Card key={ticket.id} className="overflow-hidden border-2 border-zinc-800 bg-[#09090b] rounded-[2rem] hover:border-amber-600/30 transition-all duration-300 group">
                            <div className="flex flex-col lg:flex-row">
                                {/* accent stripe */}
                                <div className="w-full lg:w-1.5 bg-amber-600/60 group-hover:bg-amber-500 transition-colors flex-shrink-0" />

                                <div className="p-7 flex-1 flex flex-col lg:flex-row gap-6">

                                    {/* Info */}
                                    <div className="flex-1 space-y-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Badge variant="outline" className="h-7 px-3 font-mono font-bold text-zinc-500 border-zinc-800 bg-zinc-900/50 rounded-lg text-xs">
                                                #{ticket.id}
                                            </Badge>
                                            <Badge className="bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-black uppercase tracking-wider rounded-lg animate-pulse">
                                                Awaiting Decision
                                            </Badge>
                                            <span className="text-[10px] text-zinc-600 font-medium ml-auto">
                                                {new Date(ticket.updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-3xl font-black text-white tracking-tight uppercase italic leading-none">
                                                {ticket.studentName}
                                            </h3>
                                            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-zinc-500 font-medium">
                                                <span className="flex items-center gap-1.5">
                                                    <User className="w-3.5 h-3.5 text-zinc-600" />{ticket.studentId}
                                                </span>
                                                <span className="flex items-center gap-1.5">
                                                    <Monitor className="w-3.5 h-3.5 text-zinc-600" />{ticket.deviceType}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3 bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                                            <Truck className="w-5 h-5 text-zinc-600 mt-0.5 flex-shrink-0" />
                                            <div>
                                                <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-0.5">Vendor</p>
                                                <p className="text-base font-bold text-zinc-300">
                                                    {ticket.externalRepairCompany || "Pending Vendor Assignment"}
                                                </p>
                                                {ticket.externalTrackingNumber && (
                                                    <p className="text-xs font-mono text-zinc-600 mt-0.5">{ticket.externalTrackingNumber}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex flex-col justify-center gap-3 min-w-[200px] lg:border-l lg:border-zinc-800 lg:pl-6">
                                        <Button
                                            onClick={() => setApprovingTicket(ticket)}
                                            className="w-full h-14 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm uppercase tracking-wider rounded-xl transition-all"
                                        >
                                            <CheckCircle2 className="w-5 h-5 mr-2" />
                                            Approve
                                        </Button>
                                        <Button
                                            variant="outline"
                                            onClick={() => setRejectingTicket(ticket)}
                                            className="w-full h-14 border-2 border-rose-900/30 bg-rose-950/10 hover:bg-rose-950/40 text-rose-500 font-black text-sm uppercase tracking-wider rounded-xl hover:border-rose-600/50 transition-all"
                                        >
                                            <XCircle className="w-5 h-5 mr-2" />
                                            Reject
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </main>

            {/* ── REJECT DIALOG ── */}
            <Dialog open={!!rejectingTicket} onOpenChange={(open) => !open && setRejectingTicket(null)}>
                <DialogContent className="sm:max-w-md bg-zinc-900 border-2 border-zinc-800 text-white p-0 overflow-hidden">
                    <DialogHeader className="p-6 bg-rose-950/20 border-b border-rose-900/20">
                        <DialogTitle className="flex items-center gap-2 text-rose-500 text-xl font-black uppercase tracking-tight">
                            <AlertTriangle className="w-6 h-6" />
                            Confirm Rejection
                        </DialogTitle>
                        <DialogDescription className="text-rose-200/60 font-medium">
                            This action will notify IT Command. Please verify the reason below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="p-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-500 uppercase tracking-wider">Rejection Notice</label>
                            <Textarea
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                className="min-h-[150px] bg-black/50 border-zinc-800 text-zinc-200 font-medium rounded-xl focus-visible:border-rose-500/50 focus-visible:ring-rose-500/20"
                            />
                        </div>
                    </div>
                    <DialogFooter className="p-6 bg-zinc-950 border-t border-zinc-800 gap-3">
                        <Button variant="ghost" onClick={() => setRejectingTicket(null)} className="font-bold text-zinc-400 hover:text-white">
                            Cancel
                        </Button>
                        <Button onClick={handleRejectSubmit} className="font-bold bg-rose-600 hover:bg-rose-700 text-white px-8">
                            Reject
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* ── APPROVE DIALOG ── */}
            <Dialog open={!!approvingTicket} onOpenChange={(open) => !open && setApprovingTicket(null)}>
                <DialogContent className="sm:max-w-md bg-zinc-900 border-2 border-zinc-800 text-white p-0 overflow-hidden">
                    <DialogHeader className="p-6 bg-emerald-950/20 border-b border-emerald-900/20">
                        <DialogTitle className="flex items-center gap-3 text-emerald-500 text-xl font-black uppercase tracking-tight">
                            <Banknote className="w-6 h-6" />
                            Authorize Cost
                        </DialogTitle>
                        <DialogDescription className="text-emerald-200/60 font-medium">
                            Enter the approved estimated repair cost to finalize this request.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="p-8 space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-500 uppercase tracking-wider">Estimated Cost (EGP)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-black text-lg">EGP</span>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={repairCost}
                                    onChange={(e) => setRepairCost(e.target.value)}
                                    className="h-16 pl-20 text-3xl font-black bg-black/50 border-zinc-800 text-white rounded-xl focus-visible:border-emerald-500/50 focus-visible:ring-emerald-500/20"
                                    autoFocus
                                />
                            </div>
                            <p className="text-[10px] font-bold text-zinc-600 uppercase">
                                This amount will be logged against the department budget.
                            </p>
                        </div>
                    </div>
                    <DialogFooter className="p-6 bg-zinc-950 border-t border-zinc-800 gap-3">
                        <Button variant="ghost" onClick={() => setApprovingTicket(null)} className="font-bold text-zinc-400 hover:text-white">
                            Cancel
                        </Button>
                        <Button
                            onClick={handleApproveSubmit}
                            disabled={!repairCost}
                            className="font-bold bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-12 text-lg disabled:opacity-40"
                        >
                            Confirm & Approve
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
