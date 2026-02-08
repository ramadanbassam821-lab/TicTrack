"use client"

import { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
    TicketIcon,
    CheckCircle2,
    Clock,
    Activity,
    Monitor,
    Zap,
    TrendingUp
} from "lucide-react"
import { getTickets } from "@/lib/ticket-data"
import type { Ticket } from "@/lib/types"
import { cn } from "@/lib/utils"

interface StatCardProps {
    title: string
    value: number | string
    icon: React.ElementType
    description: string
    color: string
}

function StatCard({ title, value, icon: Icon, description, color }: StatCardProps) {
    return (
        <Card className="overflow-hidden border-2 hover:border-primary/50 transition-all duration-300">
            <CardContent className="p-6">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-xs font-black text-muted-foreground uppercase tracking-widest mb-1">{title}</p>
                        <h3 className="text-3xl font-black tracking-tighter">{value}</h3>
                        <p className="text-[10px] font-bold text-muted-foreground mt-1">{description}</p>
                    </div>
                    <div className={cn("p-4 rounded-2xl", color)}>
                        <Icon className="w-6 h-6 text-white" />
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}

export default function StudentOverview() {
    const [tickets, setTickets] = useState<Ticket[]>([])

    useEffect(() => {
        setTickets(getTickets())

        const handleStorage = () => {
            setTickets(getTickets())
        }

        window.addEventListener("storage", handleStorage)
        return () => window.removeEventListener("storage", handleStorage)
    }, [])

    const stats = useMemo(() => {
        const total = tickets.length
        const active = tickets.filter(t => !["resolved", "closed"].includes(t.status)).length
        const resolved = tickets.filter(t => t.status === "resolved").length
        const closed = tickets.filter(t => t.status === "closed").length

        return { total, active, resolved, closed }
    }, [tickets])

    const issueStats = useMemo(() => {
        const software = tickets.filter(t => t.issueCategory === "software").length
        const hardware = tickets.filter(t => t.issueCategory === "hardware").length
        const totalCount = software + hardware || 1
        return {
            software,
            hardware,
            swPercent: Math.round((software / totalCount) * 100),
            hwPercent: Math.round((hardware / totalCount) * 100)
        }
    }, [tickets])

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Total Tickets"
                    value={stats.total}
                    icon={TicketIcon}
                    description="Total requests submitted"
                    color="bg-zinc-900"
                />
                <StatCard
                    title="Active Repairs"
                    value={stats.active}
                    icon={Activity}
                    description="Currently being handled"
                    color="bg-primary"
                />
                <StatCard
                    title="Ready for Pickup"
                    value={stats.resolved}
                    icon={CheckCircle2}
                    description="Fixed and waiting"
                    color="bg-emerald-600"
                />
                <StatCard
                    title="Historical Fixes"
                    value={stats.closed}
                    icon={Clock}
                    description="Successfully completed"
                    color="bg-amber-600"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                { }
                <Card className="lg:col-span-2 border-2 rounded-[2rem] overflow-hidden">
                    <CardHeader className="p-8 border-b">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <TrendingUp className="w-6 h-6 text-primary" />
                                <CardTitle className="text-xl font-black uppercase tracking-tight">Issue Intelligence</CardTitle>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-primary" />
                                    <span className="text-[10px] font-black uppercase text-muted-foreground">Software</span>
                                </div>
                                <div className="flex items-center gap-1.5 ml-4">
                                    <div className="w-3 h-3 rounded-full bg-zinc-900" />
                                    <span className="text-[10px] font-black uppercase text-muted-foreground">Hardware</span>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <div className="flex justify-between items-end">
                                        <h4 className="text-xs font-black text-muted-foreground uppercase tracking-widest">Software vs Hardware</h4>
                                        <span className="text-3xl font-black tracking-tighter text-primary">{issueStats.swPercent}% <span className="text-muted-foreground text-sm">vs</span> <span className="text-zinc-900">{issueStats.hwPercent}%</span></span>
                                    </div>
                                    <div className="h-6 w-full bg-zinc-100 rounded-2xl overflow-hidden flex shadow-inner">
                                        <div
                                            className="h-full bg-primary transition-all duration-1000 ease-out border-r-4 border-white"
                                            style={{ width: `${issueStats.swPercent}%` }}
                                        />
                                        <div
                                            className="h-full bg-zinc-900 transition-all duration-1000 ease-out"
                                            style={{ width: `${issueStats.hwPercent}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="p-6 bg-primary/5 border-2 border-primary/10 rounded-3xl group hover:bg-primary/10 transition-colors">
                                        <Zap className="w-5 h-5 text-primary mb-3" />
                                        <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Software Issues</p>
                                        <p className="text-2xl font-black tracking-tight">{issueStats.software}</p>
                                    </div>
                                    <div className="p-6 bg-zinc-50 border-2 border-zinc-200 rounded-3xl group hover:bg-zinc-100 transition-colors">
                                        <Activity className="w-5 h-5 text-zinc-900 mb-3" />
                                        <p className="text-[10px] font-black text-muted-foreground uppercase mb-1">Hardware Issues</p>
                                        <p className="text-2xl font-black tracking-tight">{issueStats.hardware}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col justify-center bg-zinc-900 p-8 rounded-[2rem] text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                                <div className="relative z-10">
                                    <h4 className="text-xl font-black tracking-tight uppercase italic mb-4">Diagnostics Report</h4>
                                    <p className="text-zinc-400 text-sm font-medium leading-relaxed mb-6">
                                        {issueStats.software >= issueStats.hardware
                                            ? "Your records indicate a pattern of software-related disruptions. We recommend clearing your cache and monitoring background processes to maintain terminal stability."
                                            : "A majority of your requests involve physical hardware components. Please handle your machine with care and ensure the cooling vents remain unobstructed."
                                        }
                                    </p>
                                    <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                                        <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                                            <Monitor className="w-5 h-5 text-primary" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest leading-none mb-1">Current Focus</p>
                                            <p className="text-xs font-black uppercase text-white">{issueStats.software >= issueStats.hardware ? 'Software Optimization' : 'Hardware Preservation'}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                { }
                <Card className="border-2 rounded-[2rem] overflow-hidden">
                    <CardHeader className="p-8 border-b">
                        <CardTitle className="text-xl font-black uppercase tracking-tight flex items-center gap-3">
                            <Activity className="w-6 h-6 text-primary" />
                            Recent Pulse
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-8 space-y-6">
                        {tickets.slice(0, 4).map((ticket, i) => (
                            <div key={ticket.id} className="flex gap-4 group">
                                <div className="relative">
                                    <div className={cn(
                                        "w-2 h-2 rounded-full mt-2 ring-4 ring-background",
                                        ticket.status === 'resolved' ? 'bg-emerald-500 ring-emerald-500/10' :
                                            ticket.status === 'in-progress' ? 'bg-amber-500 ring-amber-500/10' : 'bg-primary ring-primary/10'
                                    )} />
                                    {i !== 3 && <div className="absolute top-4 left-1 bottom--4 w-px bg-border" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">{new Date(ticket.createdAt).toLocaleDateString()}</p>
                                    <p className="text-sm font-black text-foreground uppercase truncate group-hover:text-primary transition-colors">#{ticket.id} Status Update</p>
                                    <p className="text-xs text-muted-foreground font-bold tracking-tight">Status: <span className="uppercase">{ticket.status}</span></p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

