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
    DollarSign
} from "lucide-react"
import { getTickets, updateTicket } from "@/lib/ticket-data"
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
        const loadData = () => {
            const allTickets = getTickets()
            const relevant = allTickets.filter(
                t => (t.status === "waiting-external" || t.isExternal) &&
                    t.status !== "closed" &&
                    t.status !== "resolved"
            ).map(t => ({
                ...t,
                approvalStatus: t.approvalStatus || 'pending'
            })).filter(t => t.approvalStatus === 'pending')

            setTickets(relevant)
            setLoading(false)
        }

        loadData()
        const interval = setInterval(loadData, 2000)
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

    const handleApproveSubmit = () => {
        if (approvingTicket && repairCost) {
            updateTicket(approvingTicket.id, {
                approvalStatus: 'approved',
                repairCost: parseFloat(repairCost) || 0
            })
            setApprovingTicket(null)
            setRepairCost("")
        }
    }

    const handleRejectSubmit = () => {
        if (rejectingTicket && rejectionReason) {
            updateTicket(rejectingTicket.id, {
                approvalStatus: 'rejected',
                rejectionReason: rejectionReason
            })
            setRejectingTicket(null)
        }
    }

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-white">
            <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
                <div className="p-8 pb-4">
                    <h2 className="text-3xl font-black tracking-tighter uppercase italic text-white">Pending verifications</h2>
                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] mt-1 animated-pulse">Action Required</p>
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

            <main className="p-8 space-y-6">
                {filteredTickets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-800 rounded-[3rem] bg-zinc-900/20">
                        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                            <Clock className="w-10 h-10 text-zinc-600" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-500 uppercase tracking-tight">No Pending Approvals</h3>
                        <p className="text-sm text-zinc-600 font-medium">All financial requests have been processed.</p>
                    </div>
                ) : (
                    filteredTickets.map(ticket => (
                        <Card key={ticket.id} className="overflow-hidden border-2 border-zinc-800 bg-[#09090b] rounded-[2rem] hover:border-red-600/30 transition-all duration-300 group">
                            <div className="flex flex-col lg:flex-row">
                                {}
                                <div className="w-full lg:w-4 bg-zinc-800 group-hover:bg-white/20 transition-colors" />

                                <div className="p-8 flex-1 flex flex-col lg:flex-row gap-8">

                                    {}
                                    <div className="flex-1 space-y-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-4">
                                                <Badge variant="outline" className="h-8 px-3 font-mono font-bold text-zinc-500 border-zinc-800 bg-zinc-900/50 rounded-lg">#{ticket.id}</Badge>
                                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Submitted {new Date(ticket.updatedAt).toLocaleDateString()}</span>
                                            </div>
                                            <Badge className="bg-white text-black border-0 uppercase tracking-wider font-black text-[10px] px-3 py-1 animate-pulse">Action Required</Badge>
                                        </div>

                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-1">Student Identity</p>
                                                <h3 className="text-4xl font-black text-white tracking-tight uppercase italic">{ticket.studentName}</h3>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                                                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Student ID</p>
                                                    <div className="flex items-center gap-3">
                                                        <User className="w-5 h-5 text-red-600" />
                                                        <span className="text-xl font-bold text-zinc-200">{ticket.studentId}</span>
                                                    </div>
                                                </div>
                                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                                                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Device Model</p>
                                                    <div className="flex items-center gap-3">
                                                        <Monitor className="w-5 h-5 text-red-600" />
                                                        <span className="text-xl font-bold text-zinc-200">{ticket.deviceType}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-zinc-900/30 p-6 rounded-2xl border border-zinc-800 flex items-start gap-4">
                                            <Truck className="w-6 h-6 text-zinc-500 mt-1" />
                                            <div>
                                                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Vendor Details</p>
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-lg font-bold text-zinc-300">{ticket.externalRepairCompany || "Pending Vendor Assignment"}</span>
                                                    <span className="text-xs font-mono text-zinc-600">{ticket.externalTrackingNumber}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {}
                                    <div className="flex flex-col justify-center gap-4 min-w-[240px] border-l border-zinc-800 lg:pl-8">
                                        <Button
                                            onClick={() => setApprovingTicket(ticket)}
                                            className="w-full h-16 bg-green-600 hover:bg-green-500 text-white font-black text-lg uppercase tracking-wider shadow-lg shadow-green-900/20 rounded-xl"
                                        >
                                            <CheckCircle2 className="w-6 h-6 mr-3" />
                                            Approve
                                        </Button>
                                        <Button
                                            variant="outline"
                                            onClick={() => setRejectingTicket(ticket)}
                                            className="w-full h-16 border-2 border-red-900/30 bg-red-950/10 hover:bg-red-950/50 text-red-600 font-black text-lg uppercase tracking-wider rounded-xl hover:border-red-600/50"
                                        >
                                            <XCircle className="w-6 h-6 mr-3" />
                                            Reject
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </main>

            {}
            <Dialog open={!!rejectingTicket} onOpenChange={(open) => !open && setRejectingTicket(null)}>
                <DialogContent className="sm:max-w-md bg-zinc-900 border-2 border-zinc-800 text-white p-0 overflow-hidden">
                    <DialogHeader className="p-6 bg-red-950/20 border-b border-red-900/20">
                        <DialogTitle className="flex items-center gap-2 text-red-500 text-xl font-black uppercase tracking-tight">
                            <AlertTriangle className="w-6 h-6" />
                            Confirm Rejection
                        </DialogTitle>
                        <DialogDescription className="text-red-200/60 font-medium">
                            This action will notify IT Command. Please verify the reason below.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="p-6 space-y-4">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-500 uppercase tracking-wider">Rejection Notice</label>
                            <Textarea
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                className="min-h-[150px] bg-black/50 border-zinc-800 text-zinc-200 font-medium rounded-xl focus-visible:border-red-500/50 focus-visible:ring-red-500/20"
                            />
                        </div>
                    </div>
                    <DialogFooter className="p-6 bg-zinc-950 border-t border-zinc-800 gap-3">
                        <Button variant="ghost" onClick={() => setRejectingTicket(null)} className="font-bold text-zinc-400 hover:text-white">Cancel</Button>
                        <Button onClick={handleRejectSubmit} className="font-bold bg-red-600 hover:bg-red-700 text-white px-8">
                            Reject
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {}
            <Dialog open={!!approvingTicket} onOpenChange={(open) => !open && setApprovingTicket(null)}>
                <DialogContent className="sm:max-w-md bg-zinc-900 border-2 border-zinc-800 text-white p-0 overflow-hidden">
                    <DialogHeader className="p-6 bg-green-950/20 border-b border-green-900/20">
                        <DialogTitle className="flex items-center gap-3 text-green-500 text-xl font-black uppercase tracking-tight">
                            <DollarSign className="w-6 h-6" />
                            Authorize Cost
                        </DialogTitle>
                        <DialogDescription className="text-green-200/60 font-medium">
                            Enter the approved estimated repair cost to finalize this request.
                        </DialogDescription>
                    </DialogHeader>
                    <div className="p-8 space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-zinc-500 uppercase tracking-wider">Estimated Cost (USD)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 font-black text-lg">$</span>
                                <Input
                                    type="number"
                                    placeholder="0.00"
                                    value={repairCost}
                                    onChange={(e) => setRepairCost(e.target.value)}
                                    className="h-16 pl-8 text-3xl font-black bg-black/50 border-zinc-800 text-white rounded-xl focus-visible:border-green-500/50 focus-visible:ring-green-500/20"
                                    autoFocus
                                />
                            </div>
                            <p className="text-[10px] font-bold text-zinc-600 uppercase">This amount will be logged against the department budget.</p>
                        </div>
                    </div>
                    <DialogFooter className="p-6 bg-zinc-950 border-t border-zinc-800 gap-3">
                        <Button variant="ghost" onClick={() => setApprovingTicket(null)} className="font-bold text-zinc-400 hover:text-white">Cancel</Button>
                        <Button onClick={handleApproveSubmit} className="font-bold bg-green-600 hover:bg-green-700 text-white px-8 h-12 text-lg">
                            Confirm & Approve
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
