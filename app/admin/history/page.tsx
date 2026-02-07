"use client"

import { useState, useEffect, useMemo } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
    CheckCircle2,
    XCircle,
    Clock,
    User,
    Monitor,
    Truck,
    DollarSign
} from "lucide-react"
import { getTickets } from "@/lib/ticket-data"
import type { Ticket } from "@/lib/types"
import AdminFilterPanel from "@/components/admin/admin-filter-panel"

export default function ApprovalHistoryPage() {
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<'all' | 'approved' | 'rejected'>('all')
    const [deviceFilter, setDeviceFilter] = useState("all")

    useEffect(() => {
        const loadData = () => {
            const allTickets = getTickets()
            const relevant = allTickets.filter(
                t => (t.approvalStatus === 'approved' || t.approvalStatus === 'rejected')
            )
            setTickets(relevant)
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

        if (statusFilter !== 'all') {
            list = list.filter(t => t.approvalStatus === statusFilter)
        }

        if (deviceFilter !== "all") {
            list = list.filter(t => t.deviceType === deviceFilter)
        }

        return list.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    }, [tickets, searchQuery, statusFilter, deviceFilter])

    return (
        <div className="min-h-screen bg-zinc-950 font-sans text-white">
            <div className="sticky top-0 z-40 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
                <div className="p-8 pb-4">
                    <h2 className="text-3xl font-black tracking-tighter uppercase italic text-white">Decision Archive</h2>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] mt-1">Historic Approval Log</p>
                </div>
                <AdminFilterPanel
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    statusFilter={statusFilter}
                    onStatusFilterChange={(val) => setStatusFilter(val === 'pending' ? 'all' : val)}
                    deviceFilter={deviceFilter}
                    onDeviceFilterChange={setDeviceFilter}
                />
            </div>

            <main className="p-8 space-y-6">
                {filteredTickets.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-zinc-800 rounded-[3rem] bg-zinc-900/20">
                        <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-800">
                            <Clock className="w-10 h-10 text-zinc-600" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-500 uppercase tracking-tight">No Archive Found</h3>
                        <p className="text-sm text-zinc-600 font-medium">No historical data matches your filters.</p>
                    </div>
                ) : (
                    filteredTickets.map(ticket => (
                        <Card key={ticket.id} className="overflow-hidden border-2 border-zinc-800 bg-[#09090b] rounded-[2rem] hover:border-zinc-700 transition-all duration-300">
                            <div className="flex flex-col lg:flex-row">
                                {}
                                <div className={`w-full lg:w-4 ${ticket.approvalStatus === 'approved' ? 'bg-green-600' : 'bg-red-600'}`} />

                                <div className="p-8 flex-1 flex flex-col lg:flex-row gap-8">

                                    {}
                                    <div className="flex-1 space-y-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex items-center gap-4">
                                                <Badge variant="outline" className="h-8 px-3 font-mono font-bold text-zinc-500 border-zinc-800 bg-zinc-900/50 rounded-lg">#{ticket.id}</Badge>
                                                <span className="text-xs font-bold text-zinc-500 uppercase tracking-wide">Processed {new Date(ticket.updatedAt).toLocaleDateString()}</span>
                                            </div>
                                            {ticket.approvalStatus === 'approved' ? (
                                                <Badge className="bg-green-600 text-white border-0 uppercase tracking-wider font-black text-[10px] px-3 py-1">Authorized</Badge>
                                            ) : (
                                                <Badge className="bg-red-600 text-white border-0 uppercase tracking-wider font-black text-[10px] px-3 py-1">Request Denied</Badge>
                                            )}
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
                                                        <User className="w-5 h-5 text-zinc-400" />
                                                        <span className="text-xl font-bold text-zinc-200">{ticket.studentId}</span>
                                                    </div>
                                                </div>
                                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
                                                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-1">Device Model</p>
                                                    <div className="flex items-center gap-3">
                                                        <Monitor className="w-5 h-5 text-zinc-400" />
                                                        <span className="text-xl font-bold text-zinc-200">{ticket.deviceType}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {}
                                    <div className="flex flex-col justify-center gap-3 min-w-[300px] border-l border-zinc-800 lg:pl-8">
                                        {ticket.approvalStatus === 'approved' ? (
                                            <div className="space-y-4">
                                                <div className="bg-green-950/20 p-6 rounded-2xl border border-green-900/30 flex items-center gap-4">
                                                    <div className="p-3 bg-green-900/40 rounded-xl text-green-500">
                                                        <DollarSign className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Authorized Cost</p>
                                                        <p className="text-3xl font-black text-white">${ticket.repairCost?.toFixed(2) || '0.00'}</p>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 text-zinc-500 text-xs font-bold px-2">
                                                    <Truck className="w-4 h-4" />
                                                    {ticket.externalRepairCompany}
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="bg-red-950/20 p-6 rounded-2xl border border-red-900/30">
                                                <div className="flex items-center gap-3 mb-3 text-red-500">
                                                    <XCircle className="w-6 h-6" />
                                                    <p className="text-xs font-black uppercase tracking-widest">Rejection Reason</p>
                                                </div>
                                                <p className="text-lg font-medium text-red-200/80 italic">"{ticket.rejectionReason}"</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))
                )}
            </main>
        </div>
    )
}
