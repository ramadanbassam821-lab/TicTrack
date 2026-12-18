"use client"

import { useMemo, useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
    TicketIcon,
    CheckCircle2,
    Clock,
    Activity,
    Monitor,
    Zap,
    TrendingUp,
    ShieldCheck,
    Wrench,
    Tag as TagIcon,
    Unplug,
    Cpu,
    Archive,
    ArrowUpRight,
    Search
} from "lucide-react"
import { getTickets } from "@/lib/api/tickets"
import type { Ticket } from "@/lib/types"
import { cn } from "@/lib/utils"
import {
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    CartesianGrid,
    Legend,
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    AreaChart,
    Area,
} from "recharts"
import { CountUp } from "@/components/ui/count-up"
import Link from "next/link"

interface StatCardProps {
    title: string
    value: number
    icon: React.ElementType
    description: string
    color: string
}

function StatCard({ title, value, icon: Icon, description, color, urgent }: any) {
    return (
        <div className={cn(
            "relative group overflow-hidden bg-card/40 border-2 border-border/50 rounded-[2.5rem] p-8 backdrop-blur-md transition-all duration-500 hover:border-primary/50 hover:scale-[1.02]",
            color === 'red' && "border-primary/20 bg-primary/5"
        )}>
            {/* Glow Effect */}
            <div className={cn(
                "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
                color === 'red' ? "bg-primary" : "bg-zinc-400"
            )} />

            <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={cn(
                    "p-4 rounded-2xl transition-transform duration-500 group-hover:rotate-12",
                    color === 'red' ? "bg-primary text-white" : "bg-muted text-muted-foreground"
                )}>
                    <Icon className="w-6 h-6" />
                </div>
                {urgent && (
                    <span className="text-[10px] font-black bg-primary/10 text-primary px-3 py-1 rounded-full animate-pulse border-none">ACTIVE_REP</span>
                )}
            </div>

            <div className="relative z-10">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">{title}</p>
                <div className="flex items-baseline gap-2">
                    <span className={cn(
                        "text-5xl font-black tracking-tighter italic",
                        color === 'red' ? "text-primary" : "text-foreground"
                    )}><CountUp end={value} /></span>
                    <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">Logs</span>
                </div>
                <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-widest mt-2">{description}</p>
            </div>
        </div>
    )
}

export default function StudentOverview({ tickets }: { tickets: Ticket[] }) {
    const stats = useMemo(() => {
        const total = tickets.length
        const active = tickets.filter(t => !["resolved", "closed"].includes(t.status)).length
        const resolved = tickets.filter(t => t.status === "resolved").length
        const archived = tickets.filter(t => t.status === "closed").length
        const highPriority = tickets.filter(t => t.priority && ["high", "critical"].includes(t.priority)).length

        return { total, active, resolved, archived, highPriority }
    }, [tickets])

    const tagData = useMemo(() => {
        const tagMap: Record<string, number> = {}
        tickets.forEach(t => {
            (t.tags || []).forEach(tag => {
                tagMap[tag] = (tagMap[tag] || 0) + 1
            })
        })
        return Object.entries(tagMap)
            .map(([name, value]) => ({ name: name.toUpperCase(), value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 6)
    }, [tickets])

    const statusFlowData = useMemo(() => {
        const open = tickets.filter(t => t.status === "open").length
        const inProgress = tickets.filter(t => t.status === "in-progress").length
        const resolved = tickets.filter(t => t.status === "resolved").length
        return [
            { name: "QUEUED", value: open, fill: "var(--muted-foreground)" },
            { name: "REPAIRING", value: inProgress, fill: "#ef4444" },
            { name: "RESOLVED", value: resolved, fill: "var(--foreground)" },
        ].filter(d => d.value > 0)
    }, [tickets])

    const priorityRadar = useMemo(() => {
        const p = { critical: 0, high: 0, medium: 0, low: 0 }
        tickets.forEach(t => {
            if (t.priority === 'critical') p.critical++
            else if (t.priority === 'high') p.high++
            else if (t.priority === 'medium') p.medium++
            else p.low++
        })
        return [
            { subject: 'CRITICAL', A: p.critical, fullMark: Math.max(...Object.values(p)) + 1 },
            { subject: 'HIGH', A: p.high, fullMark: Math.max(...Object.values(p)) + 1 },
            { subject: 'MEDIUM', A: p.medium, fullMark: Math.max(...Object.values(p)) + 1 },
            { subject: 'LOW', A: p.low, fullMark: Math.max(...Object.values(p)) + 1 },
        ]
    }, [tickets])

    if (tickets.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-border bg-muted/20 px-6 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-card">
                    <Unplug className="w-7 h-7 text-muted-foreground" />
                </div>
                <div className="text-center">
                    <h3 className="mb-2 text-xl font-bold">No tickets yet</h3>
                    <p className="text-sm text-muted-foreground">Create your first support ticket when you need help.</p>
                </div>
                <Link
                    href="/student/new-ticket"
                    className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground"
                >
                    Create ticket
                </Link>
            </div>
        )
    }

    return (
        <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Tickets"
                    value={stats.total}
                    icon={Activity}
                    description="All your tickets"
                    color="zinc"
                />
                <StatCard
                    title="In Progress"
                    value={stats.active}
                    icon={Wrench}
                    description="Currently being fixed"
                    color="red"
                    urgent={stats.active > 0}
                />
                <StatCard
                    title="Completed"
                    value={stats.resolved}
                    icon={ShieldCheck}
                    description="Ready for pickup"
                    color="zinc"
                />
                <StatCard
                    title="Archived"
                    value={stats.archived}
                    icon={Archive}
                    description="Closed tickets"
                    color="zinc"
                />
            </div>

            {/* Graphics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Priority Radar */}
                <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Priority Levels</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Your Tickets by Priority</p>
                        </div>
                        <Cpu className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10 flex items-center justify-center">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={priorityRadar}>
                                    <PolarGrid stroke="var(--border)" />
                                    <PolarAngleAxis
                                        dataKey="subject"
                                        tick={{ fill: "var(--muted-foreground)", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <Radar
                                        name="Dispatches"
                                        dataKey="A"
                                        stroke="#ef4444"
                                        strokeWidth={3}
                                        fill="#ef4444"
                                        fillOpacity={0.4}
                                    />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-popover border-2 border-red-500/30 p-4 rounded-xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.subject}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} TICKETS</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Symptom Distribution */}
                <Card className="lg:col-span-2 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Common Issues</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Most Frequent Problem Types</p>
                        </div>
                        <TagIcon className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                                <BarChart layout="vertical" data={tagData} margin={{ left: 40, right: 30 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--border)" />
                                    <XAxis type="number" hide />
                                    <YAxis
                                        dataKey="name"
                                        type="category"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "var(--muted-foreground)", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <Tooltip
                                        cursor={{ fill: '#ef444410' }}
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-popover border-2 border-red-500/30 p-4 rounded-xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.name}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} INCIDENTS</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={25} fill="#ef4444">
                                        {tagData.map((entry, index) => (
                                            <Cell key={index} fill={index === 0 ? "#ef4444" : index < 3 ? "#991b1b" : "var(--muted)"} />
                                        ))}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Restoration Area Flow */}
                <Card className="lg:col-span-2 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Repair Progress</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Current Status of Tickets</p>
                        </div>
                        <Activity className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                                <AreaChart data={statusFlowData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "var(--muted-foreground)", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-popover border-2 border-red-500/30 p-4 rounded-xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.name}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} TICKETS</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#ef4444" strokeWidth={4} fillOpacity={1} fill="url(#colorVal)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Repair Lifecycle Pie */}
                <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Ticket Status</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Overview of All Tickets</p>
                        </div>
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: "COMPLETED", value: stats.resolved, fill: "var(--foreground)" },
                                            { name: "ARCHIVED", value: stats.archived, fill: "var(--muted)" },
                                            { name: "ACTIVE", value: stats.active, fill: "#ef4444" }
                                        ].filter(x => x.value > 0)}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-popover border-2 border-border p-4 rounded-xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{payload[0].name}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value}</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>

                            {/* Center Text */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center -mt-6">
                                <p className="text-3xl font-black text-foreground">{stats.total}</p>
                                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider">Total</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Feed */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Card className="lg:col-span-3 border-2 rounded-[2.5rem] overflow-hidden bg-card/40 backdrop-blur-md transition-all duration-500 hover:border-primary/20">
                    <CardHeader className="p-8 border-b bg-muted/20">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Activity className="w-6 h-6 text-primary" />
                                <CardTitle className="text-2xl font-black uppercase tracking-tight italic">Terminal Feed</CardTitle>
                            </div>
                            <Button variant="ghost" className="text-xs font-black uppercase tracking-widest gap-2">
                                Access Full Logs <ArrowUpRight className="w-4 h-4" />
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {tickets.slice(0, 4).map((ticket, i) => (
                            <div key={ticket.id} className="flex gap-4 group p-4 rounded-2xl hover:bg-muted/30 transition-all border-2 border-transparent hover:border-border/50">
                                <div className="h-12 w-12 bg-card border-2 border-border/50 rounded-xl flex items-center justify-center font-black text-xs shrink-0 group-hover:bg-primary group-hover:text-white transition-all">
                                    #{ticket.id.split('-')[1]}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">{new Date(ticket.createdAt).toLocaleDateString()}</p>
                                    <h4 className="text-sm font-black truncate">{ticket.issueDescription}</h4>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className={cn(
                                            "w-2 h-2 rounded-full",
                                            ticket.status === 'resolved' ? 'bg-emerald-500' :
                                                ticket.status === 'in-progress' ? 'bg-amber-500' : 'bg-primary'
                                        )} />
                                        <span className="text-[10px] font-black uppercase text-muted-foreground tracking-widest italic">{ticket.status}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

