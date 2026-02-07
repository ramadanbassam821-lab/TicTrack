"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTickets } from "@/lib/ticket-data"
import type { Ticket } from "@/lib/types"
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
  PolarRadiusAxis,
  AreaChart,
  Area,
} from "recharts"
import {
  AlertCircle,
  Zap,
  ShieldCheck,
  Wrench,
  Clock,
  TrendingUp,
  Activity,
  Tag as TagIcon,
  Layers,
  Cpu,
  Unplug
} from "lucide-react"
import { cn } from "@/lib/utils"

export default function DashboardOverview() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [isInitialLoading, setIsInitialLoading] = useState(true)

  useEffect(() => {
    const loadTickets = () => {
      const allTickets = getTickets()
      setTickets(allTickets)
      setIsInitialLoading(false)
    }
    const timeout = setTimeout(loadTickets, 300)
    return () => clearTimeout(timeout)
  }, [])

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter((t) => t.status === "open").length,
      assigned: tickets.filter((t) => t.status === "assigned").length,
      inProgress: tickets.filter((t) => t.status === "in-progress").length,
      closed: tickets.filter((t) => t.status === "closed").length,
      resolved: tickets.filter((t) => t.status === "resolved").length,
      reopened: tickets.filter((t) => t.status === "reopened").length,
      isDept: tickets.filter(t => t.department === 'IS').length,
      csDept: tickets.filter(t => t.department === 'CS').length,
      overdue: tickets.filter((t) => {
        const startTime = (t.status === "reopened" && t.reopenedAt)
          ? new Date(t.reopenedAt).getTime()
          : new Date(t.createdAt).getTime();

        const diff = Date.now() - startTime
        return (
          diff > 15 * 60 * 1000 &&
          (t.status === "open" || t.status === "reopened")
        )
      }).length
    }
  }, [tickets])
  const gradeData = useMemo(() => {
    const grades = { senior: 0, wheeler: 0, junior: 0 }
    tickets.forEach(t => {
      if (t.year === 'senior') grades.senior++
      if (t.year === 'wheeler') grades.wheeler++
      if (t.year === 'junior') grades.junior++
    })
    return [
      { subject: 'Seniors', A: grades.senior, fullMark: Math.max(grades.senior, grades.wheeler, grades.junior) + 2 },
      { subject: 'Wheelers', A: grades.wheeler, fullMark: Math.max(grades.senior, grades.wheeler, grades.junior) + 2 },
      { subject: 'Juniors', A: grades.junior, fullMark: Math.max(grades.senior, grades.wheeler, grades.junior) + 2 },
    ]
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

  const statusChartData = [
    { name: "REPAIRING", value: stats.inProgress, fill: "#ef4444" },
    { name: "RESOLVED", value: stats.resolved, fill: "#ffffff" },
    { name: "QUEUED", value: stats.open + stats.reopened, fill: "#52525b" },
  ].filter(d => d.value > 0)

  const deptData = [
    { name: "Information Systems", value: stats.isDept, fill: "#ef4444" },
    { name: "Computer Science", value: stats.csDept, fill: "#27272a" },
  ]

  if (isInitialLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-6 bg-black/20 rounded-[3rem] border-2 border-dashed border-red-600/10">
        <div className="w-16 h-16 border-4 border-red-600/20 border-t-red-600 rounded-full animate-spin shadow-[0_0_20px_rgba(220,38,38,0.2)]" />
        <p className="font-black text-zinc-500 uppercase tracking-[0.3em]">Syncing Intelligence Pulse...</p>
      </div>
    )
  }

  return (
    <div className="space-y-10 pb-20">
      {}
      {stats.overdue > 0 && (
        <div className="relative group overflow-hidden rounded-[2.5rem] animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="absolute inset-0 bg-red-600 animate-pulse opacity-10 group-hover:opacity-20 transition-opacity rounded-[2.5rem]" />
          <div className="relative flex items-center justify-between p-8 bg-red-950/20 border-2 border-red-500/30 rounded-[2.5rem] backdrop-blur-md">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/40 animate-bounce">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Immediate Response Required</h3>
                <p className="text-sm font-bold text-red-500 uppercase tracking-widest mt-1">{stats.overdue} Critical Node(s) Exceeded 15m Response Threshold</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <StatCard
          label="Total Signal Load"
          value={stats.total}
          icon={Activity}
          sub="Cumulative Registered Nodes"
          color="zinc"
        />
        <StatCard
          label="Surgical Ops"
          value={stats.inProgress}
          icon={Wrench}
          sub="Active Bench Restorations"
          color="red"
          urgent={stats.inProgress > 5}
        />
        <StatCard
          label="Neutralized"
          value={stats.resolved}
          icon={ShieldCheck}
          sub="Ready for Dispatch"
          color="white"
        />
        <StatCard
          label="Incoming Feed"
          value={stats.open}
          icon={Clock}
          sub="Awaiting Verification"
          color="zinc"
        />
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {}
        <Card className="lg:col-span-1 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-zinc-800/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-white">Academic Heatmap</CardTitle>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Problem Density by Grade Level</p>
            </div>
            <Cpu className="w-6 h-6 text-red-500" />
          </CardHeader>
          <CardContent className="p-10 flex items-center justify-center">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={gradeData}>
                  <PolarGrid stroke="#27272a" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "#71717a", fontSize: 10, fontWeight: 900 }}
                  />
                  <Radar
                    name="Signals"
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
                          <div className="bg-black border-2 border-red-500/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.subject}</p>
                            <p className="text-2xl font-black text-white">{payload[0].value} INCIDENTS</p>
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

        {}
        <Card className="lg:col-span-2 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-zinc-800/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-white">Symptom Distribution</CardTitle>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Most Recurring Dispatch Signatures</p>
            </div>
            <TagIcon className="w-6 h-6 text-red-500" />
          </CardHeader>
          <CardContent className="p-10">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart layout="vertical" data={tagData} margin={{ left: 40, right: 30 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#27272a" />
                  <XAxis type="number" hide />
                  <YAxis
                    dataKey="name"
                    type="category"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#71717a", fontSize: 10, fontWeight: 900 }}
                  />
                  <Tooltip
                    cursor={{ fill: '#ef444410' }}
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-black border-2 border-red-500/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.name}</p>
                            <p className="text-2xl font-black text-white">{payload[0].value} DETECTIONS</p>
                          </div>
                        )
                      }
                      return null
                    }}
                  />
                  <Bar dataKey="value" radius={[0, 10, 10, 0]} barSize={25} fill="#ef4444">
                    {tagData.map((entry, index) => (
                      <Cell key={index} fill={index === 0 ? "#ef4444" : index < 3 ? "#991b1b" : "#27272a"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {}
        <Card className="lg:col-span-2 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-zinc-800/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-white">Restoration Logic</CardTitle>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Real-time Repair vs Resolution Flow</p>
            </div>
            <Unplug className="w-6 h-6 text-red-500" />
          </CardHeader>
          <CardContent className="p-10">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={statusChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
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
                          <div className="bg-black border-2 border-red-500/30 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">{payload[0].payload.name}</p>
                            <p className="text-2xl font-black text-white">{payload[0].value} UNITS</p>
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

        {}
        <Card className="lg:col-span-1 bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-zinc-800/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-white">External Logistics</CardTitle>
              <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mt-1">Approval & Budget Status</p>
            </div>
            <Zap className="w-6 h-6 text-amber-500" />
          </CardHeader>
          <CardContent className="p-10">
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Approved", value: tickets.filter(t => t.approvalStatus === 'approved').length, fill: "#22c55e" },
                      { name: "Pending", value: tickets.filter(t => t.status === "waiting-external" && t.approvalStatus !== 'approved' && t.approvalStatus !== 'rejected').length, fill: "#eab308" },
                      { name: "Rejected", value: tickets.filter(t => t.approvalStatus === 'rejected').length, fill: "#ef4444" }
                    ].filter(x => x.value > 0)}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    <Cell fill="#22c55e" />
                    <Cell fill="#eab308" />
                    <Cell fill="#ef4444" />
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

              {}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center -mt-6">
                <p className="text-3xl font-black text-white">{tickets.filter(t => t.isExternal || t.status === "waiting-external").length}</p>
                <p className="text-[9px] font-black text-zinc-500 uppercase tracking-wider">Total Ext.</p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  )
}

function StatCard({ label, value, icon: Icon, sub, color, urgent }: any) {
  return (
    <div className={cn(
      "relative group overflow-hidden bg-zinc-900/40 border-2 border-zinc-800/50 rounded-[2.5rem] p-8 backdrop-blur-md transition-all duration-500 hover:border-red-500/50 hover:scale-[1.02]",
      color === 'red' && "border-red-600/20 bg-red-600/5"
    )}>
      {}
      <div className={cn(
        "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
        color === 'red' ? "bg-red-600" : "bg-white"
      )} />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className={cn(
          "p-4 rounded-2xl shadow-lg transition-transform duration-500 group-hover:rotate-12",
          color === 'red' ? "bg-red-600 text-white" : "bg-zinc-800 text-zinc-400"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        {urgent && (
          <Badge className="bg-red-600 text-white font-black animate-pulse border-none">URGENT_EVAC</Badge>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className={cn(
            "text-5xl font-black tracking-tighter italic",
            color === 'white' ? "text-white" : color === 'red' ? "text-red-600" : "text-zinc-200"
          )}>{value}</span>
          <span className="text-xs font-black text-zinc-600 uppercase tracking-widest">Signatures</span>
        </div>
        <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mt-2">{sub}</p>
      </div>
    </div>
  )
}
