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
    ArrowUpRight,
    Search
} from "lucide-react"
import { getTickets } from "@/lib/ticket-data"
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
            color === 'blue' && "border-primary/20 bg-primary/5"
        )}>
            {/* Glow Effect */}
            <div className={cn(
                "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
                color === 'blue' ? "bg-primary" : "bg-zinc-400"
            )} />

            <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={cn(
                    "p-4 rounded-2xl shadow-lg transition-transform duration-500 group-hover:rotate-12",
                    color === 'blue' ? "bg-primary text-white" : "bg-muted text-muted-foreground"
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
                        color === 'blue' ? "text-primary" : "text-foreground"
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
            { name: "QUEUED", value: open, fill: "#71717a" },
            { name: "REPAIRING", value: inProgress, fill: "#3b82f6" },
            { name: "RESOLVED", value: resolved, fill: "#ffffff" },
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
            <div className="flex flex-col items-center justify-center py-40 gap-6 bg-muted/20 rounded-[3rem] border-2 border-dashed border-border/50 animate-in fade-in duration-700">
                <div className="w-20 h-20 rounded-2xl bg-card flex items-center justify-center border-2 border-border/50 shadow-2xl skew-x-12">
                    <Unplug className="w-10 h-10 text-muted-foreground animate-pulse" />
                </div>
                <div className="text-center">
                    <h3 className="text-xl font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">No Service Signals Detected</h3>
                    <p className="font-bold text-muted-foreground/60 uppercase tracking-widest text-[10px]">Your personal record database is currently empty</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-12 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="System Load"
                    value={stats.total}
                    icon={Activity}
                    description="Total cumulative dispatches"
                    color="zinc"
                />
                <StatCard
                    title="Active Restoration"
                    value={stats.active}
                    icon={Wrench}
                    description="Current bench cycles"
                    color="blue"
                    urgent={stats.active > 0}
                />
                <StatCard
                    title="Neutralized"
                    value={stats.resolved}
                    icon={ShieldCheck}
                    description="Ready for Extraction"
                    color="zinc"
                />
                <StatCard
                    title="Historical"
                    value={stats.archived}
                    icon={Clock}
                    description="Successfully Archived"
                    color="zinc"
                />
            </div>

            {/* Graphics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Priority Radar */}
                <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Threat Analysis</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Personal Priority Spectrum</p>
                        </div>
                        <Cpu className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10 flex items-center justify-center">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={priorityRadar}>
                                    <PolarGrid stroke="rgba(0,0,0,0.1)" />
                                    <PolarAngleAxis
                                        dataKey="subject"
                                        tick={{ fill: "#71717a", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <Radar
                                        name="Dispatches"
                                        dataKey="A"
                                        stroke="#3b82f6"
                                        strokeWidth={3}
                                        fill="#3b82f6"
                                        fillOpacity={0.4}
                                    />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background border-2 border-primary/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-primary uppercase tracking-widest">{payload[0].payload.subject}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} NODES</p>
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
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Symptom Cluster</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Most Recurring Dispatch Tags</p>
                        </div>
                        <TagIcon className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart layout="vertical" data={tagData} margin={{ left: 40, right: 30 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(0,0,0,0.05)" />
                                    <XAxis type="number" hide />
                                    <YAxis
                                        dataKey="name"
                                        type="category"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#71717a", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <Tooltip
                                        cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background border-2 border-primary/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-primary uppercase tracking-widest">{payload[0].payload.name}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} INCIDENTS</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={25} fill="#3b82f6">
                                        {tagData.map((entry, index) => (
                                            <Cell key={index} fill={index === 0 ? "#3b82f6" : index < 3 ? "#1d4ed8" : "#e4e4e7"} />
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
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Phase Transition</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Real-time Service Lifecycle Flow</p>
                        </div>
                        <Activity className="w-6 h-6 text-primary" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={statusFlowData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fill: "#71717a", fontSize: 10, fontWeight: 900 }}
                                    />
                                    <YAxis hide />
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background border-2 border-primary/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-primary uppercase tracking-widest">{payload[0].payload.name}</p>
                                                        <p className="text-2xl font-black text-foreground">{payload[0].value} UNITS</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Area type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorPrimary)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Repair Lifecycle Pie */}
                <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-primary/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic">Terminal Status</CardTitle>
                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Resolution & Archive Mix</p>
                        </div>
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                    </CardHeader>
                    <CardContent className="p-10">
                        <div className="h-[300px] w-full relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[
                                            { name: "RESOLVED", value: stats.resolved, fill: "#22c55e" },
                                            { name: "ARCHIVED", value: stats.archived, fill: "#18181b" },
                                            { name: "ACTIVE", value: stats.active, fill: "#3b82f6" }
                                        ].filter(x => x.value > 0)}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        <Cell fill="#22c55e" />
                                        <Cell fill="#18181b" />
                                        <Cell fill="#3b82f6" />
                                    </Pie>
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-background border-2 border-border p-4 rounded-xl shadow-2xl backdrop-blur-xl">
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

                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center -mt-6">
                                <p className="text-3xl font-black text-foreground">{stats.total}</p>
                                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider">Total Dispatches</p>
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

