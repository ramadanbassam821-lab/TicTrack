"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTickets } from "@/lib/ticket-data"
import type { Ticket } from "@/lib/types"
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    AreaChart,
    Area
} from "recharts"
import {
    Clock,
    CheckCircle2,
    XCircle,
    DollarSign,
    TrendingUp,
    Activity,
    Layers,
    PieChart as PieChartIcon
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function AdminOverviewPage() {
    const [tickets, setTickets] = useState<Ticket[]>([])
    const [isInitialLoading, setIsInitialLoading] = useState(true)

    useEffect(() => {
        const loadData = () => {
            const allTickets = getTickets()
            setTickets(allTickets)
            setIsInitialLoading(false)
        }
        const timeout = setTimeout(loadData, 300)
        return () => clearTimeout(timeout)
    }, [])

    const stats = useMemo(() => {
        const currentMonth = new Date().getMonth()
        const relevant = tickets.filter(t => t.status === "waiting-external" || t.isExternal)

        const pending = relevant.filter(t => !t.approvalStatus || t.approvalStatus === 'pending').length
        const approved = relevant.filter(t => t.approvalStatus === 'approved').length
        const rejected = relevant.filter(t => t.approvalStatus === 'rejected').length

        // Approved this Month logic
        const approvedThisMonth = relevant.filter(t =>
            t.approvalStatus === 'approved' &&
            new Date(t.updatedAt).getMonth() === currentMonth
        ).length

        // Mock Total Cost (Sum of explicit repairCost if exists, else estimate)
        const totalCost = relevant.reduce((acc, t) => acc + (t.repairCost || 0), 0)

        return { pending, approved, rejected, approvedThisMonth, totalCost }
    }, [tickets])

    const approvalPieData = [
        { name: "Approved", value: stats.approved, fill: "#22c55e" }, // Green
        { name: "Rejected", value: stats.rejected, fill: "#dc2626" }, // Red
        { name: "Pending", value: stats.pending, fill: "#52525b" },   // Zinc (Neutral)
    ].filter(d => d.value > 0)

    if (isInitialLoading) {
        return (
            <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] gap-6">
                <div className="w-16 h-16 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin" />
                <p className="font-black text-zinc-500 uppercase tracking-[0.3em]">Analyzing Financial Streams...</p>
            </div>
        )
    }

    return (
        <div className="p-8 space-y-10 min-h-screen bg-[#09090b] text-white">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black tracking-tighter uppercase italic text-white">Financial Command</h2>
                    <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em] flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                        Live Approval Metrics
                    </p>
                </div>
            </div>

            {/* Primary Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <StatCard
                    label="Pending Review"
                    value={stats.pending}
                    icon={Clock}
                    sub="Awaiting Decision"
                    color="zinc"
                    urgent={stats.pending > 5}
                />
                <StatCard
                    label="Approved (Mo.)"
                    value={stats.approvedThisMonth}
                    icon={CheckCircle2}
                    sub="Authorized Repairs"
                    color="green"
                />
                <StatCard
                    label="Rejected"
                    value={stats.rejected}
                    icon={XCircle}
                    sub="Denied Requests"
                    color="red"
                />
                <StatCard
                    label="Est. Liability"
                    value={`$${stats.totalCost.toLocaleString()}`}
                    icon={DollarSign}
                    sub="Total Approved Cost"
                    color="white"
                    isCurrency
                />
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Approval Distribution */}
                <Card className="lg:col-span-1 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
                    <CardHeader className="p-8 border-b border-zinc-800/50 flex flex-row items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-white">Decision Matrix</CardTitle>
                            <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Approval vs Rejection Ratio</p>
                        </div>
                        <PieChartIcon className="w-6 h-6 text-red-600" />
                    </CardHeader>
                    <CardContent className="p-10 flex items-center justify-center">
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={approvalPieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {approvalPieData.map((entry, index) => (
                                            <Cell key={index} fill={entry.fill} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        content={({ active, payload }) => {
                                            if (active && payload && payload.length) {
                                                return (
                                                    <div className="bg-black border-2 border-zinc-800 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                                                        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{payload[0].name}</p>
                                                        <p className="text-2xl font-black text-white">{payload[0].value}</p>
                                                    </div>
                                                )
                                            }
                                            return null
                                        }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Placeholder for future financial trends or more detailed lists */}
                <Card className="lg:col-span-2 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500 flex flex-col justify-center items-center text-center p-12">
                    <div className="w-24 h-24 bg-zinc-800/50 rounded-full flex items-center justify-center mb-6">
                        <Activity className="w-12 h-12 text-zinc-600" />
                    </div>
                    <h3 className="text-2xl font-black text-zinc-700 uppercase tracking-tight">Financial Velocity Stream</h3>
                    <p className="text-zinc-500 font-bold max-w-md mt-2">Historic cost analysis module is currently collecting more data points.</p>
                </Card>

            </div>
        </div>
    )
}

function StatCard({ label, value, icon: Icon, sub, color, urgent, isCurrency }: any) {
    const getColors = (c: string) => {
        switch (c) {
            case 'red': return { border: 'border-red-600/20', bg: 'bg-red-600/5', iconBg: 'bg-red-600', text: 'text-red-600', glow: 'bg-red-600' }
            case 'green': return { border: 'border-green-600/20', bg: 'bg-green-600/5', iconBg: 'bg-green-600', text: 'text-green-600', glow: 'bg-green-600' }
            // Changed Amber/Indigo to strict Zinc/White/Red as requested, but keeping Logic
            case 'zinc': return { border: 'border-zinc-800', bg: 'bg-zinc-900', iconBg: 'bg-zinc-800', text: 'text-white', glow: 'bg-white' }
            case 'white': return { border: 'border-zinc-700', bg: 'bg-zinc-800/50', iconBg: 'bg-white', text: 'text-white', glow: 'bg-white' }
            default: return { border: 'border-zinc-800/50', bg: 'bg-zinc-900/40', iconBg: 'bg-zinc-800', text: 'text-zinc-200', glow: 'bg-white' }
        }
    }

    const styles = getColors(color)

    return (
        <div className={cn(
            "relative group overflow-hidden border-2 rounded-[2.5rem] p-8 backdrop-blur-md transition-all duration-500 hover:scale-[1.02]",
            styles.bg,
            styles.border
        )}>
            {/* Glow Effect */}
            <div className={cn(
                "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
                styles.glow
            )} />

            <div className="flex items-center justify-between mb-4 relative z-10">
                <div className={cn(
                    "p-4 rounded-2xl shadow-lg transition-transform duration-500 group-hover:rotate-12",
                    styles.iconBg,
                    color === 'white' ? "text-black" : (color === 'green' || color === 'red') ? "text-white" : "text-zinc-400"
                )}>
                    <Icon className="w-6 h-6" />
                </div>
                {urgent && (
                    <Badge className="bg-red-600 text-white font-black animate-pulse border-none">ACTION_REQ</Badge>
                )}
            </div>

            <div className="relative z-10">
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">{label}</p>
                <div className="flex items-baseline gap-2">
                    <span className={cn(
                        "text-4xl font-black tracking-tighter italic",
                        styles.text
                    )}>{value}</span>
                    {!isCurrency && <span className="text-xs font-black text-zinc-600 uppercase tracking-widest">Units</span>}
                </div>
                <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mt-2">{sub}</p>
            </div>
        </div>
    )
}
