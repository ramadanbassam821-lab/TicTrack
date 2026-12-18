"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getTickets } from "@/lib/api/tickets"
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
import { CountUp } from "@/components/ui/count-up"

export default function DashboardOverview({ tickets }: { tickets: Ticket[] }) {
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
    { name: "RESOLVED", value: stats.resolved, fill: "var(--foreground)" },
    { name: "QUEUED", value: stats.open + stats.reopened, fill: "var(--muted-foreground)" },
  ].filter(d => d.value > 0)

  const deptData = [
    { name: "Information Systems", value: stats.isDept, fill: "#ef4444" },
    { name: "Computer Science", value: stats.csDept, fill: "var(--muted)" },
  ]

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-6 bg-muted/20 rounded-[3rem] border-2 border-dashed border-border/50 animate-in fade-in duration-700">
        <div className="w-20 h-20 rounded-2xl bg-muted/50 flex items-center justify-center border border-border/50 skew-x-12">
          <Unplug className="w-10 h-10 text-muted-foreground/50 animate-pulse" />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-black text-muted-foreground uppercase tracking-[0.2em] mb-2">No Active Tickets</h3>
          <p className="font-bold text-muted-foreground/60 uppercase tracking-widest text-[10px]">Adjust time horizon or filter parameters to acquire data</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-10 pb-20">
      { }
      {stats.overdue > 0 && (
        <div className="relative group overflow-hidden rounded-[2.5rem] animate-in fade-in slide-in-from-top-4 duration-500">
          <div className="absolute inset-0 bg-red-600 animate-pulse opacity-10 group-hover:opacity-20 transition-opacity rounded-[2.5rem]" />
          <div className="relative flex items-center justify-between p-8 bg-red-950/20 border-2 border-red-500/30 rounded-[2.5rem] backdrop-blur-md">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-red-600/40 animate-bounce">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic">Immediate Response Required</h3>
                <p className="text-sm font-bold text-red-500 uppercase tracking-widest mt-1">
                  <CountUp end={stats.overdue} /> Critical Ticket(s) Exceeded 15m Response Threshold
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      { }
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <StatCard
          label="Total Tickets"
          value={stats.total}
          icon={Activity}
          sub="All Tickets Submitted"
          color="zinc"
        />
        <StatCard
          label="In Progress"
          value={stats.inProgress}
          icon={Wrench}
          sub="Currently Being Fixed"
          color="red"
          urgent={stats.inProgress > 5}
        />
        <StatCard
          label="Completed"
          value={stats.resolved}
          icon={ShieldCheck}
          sub="Ready for Pickup"
          color="white"
        />
        <StatCard
          label="Waiting"
          value={stats.open}
          icon={Clock}
          sub="Pending Review"
          color="zinc"
        />
      </div>

      { }
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        { }
        <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Student Year Breakdown</CardTitle>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Tickets by Academic Year</p>
            </div>
            <Cpu className="w-6 h-6 text-red-500" />
          </CardHeader>
          <CardContent className="p-10 flex items-center justify-center">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={gradeData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "var(--muted-foreground)", fontSize: 10, fontWeight: 900 }}
                  />
                  <Radar
                    name="Tickets"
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

        { }
        <Card className="lg:col-span-2 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Common Issues</CardTitle>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Most Frequent Problem Types</p>
            </div>
            <TagIcon className="w-6 h-6 text-red-500" />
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
                            <p className="text-2xl font-black text-foreground">{payload[0].value} TICKETS</p>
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

        { }
        <Card className="lg:col-span-2 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Repair Status</CardTitle>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Current Ticket Status</p>
            </div>
            <Unplug className="w-6 h-6 text-red-500" />
          </CardHeader>
          <CardContent className="p-10">
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
                <AreaChart data={statusChartData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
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
                            <p className="text-2xl font-black text-foreground">{payload[0].value} UNITS</p>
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

        { }
        <Card className="lg:col-span-1 bg-card/40 border-2 border-border/50 rounded-[2.5rem] overflow-hidden backdrop-blur-md group hover:border-red-600/30 transition-all duration-500">
          <CardHeader className="p-8 border-b border-border/50 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-2xl font-black tracking-tighter uppercase italic text-foreground">Department Split</CardTitle>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-1">Tickets by Department</p>
            </div>
            <Zap className="w-6 h-6 text-amber-500" />
          </CardHeader>
          <CardContent className="p-10">
            <div className="h-[300px] w-full relative">
              <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={{ width: 800, height: 300 }}>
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

              { }
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center -mt-6">
                <p className="text-3xl font-black text-foreground">{tickets.filter(t => t.isExternal || t.status === "waiting-external").length}</p>
                <p className="text-[9px] font-black text-muted-foreground uppercase tracking-wider">Total Ext.</p>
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
      "relative group overflow-hidden bg-card/40 border-2 border-border/50 rounded-[2.5rem] p-8 backdrop-blur-md transition-all duration-500 hover:border-red-500/50 hover:scale-[1.02]",
      color === 'red' && "border-red-600/20 bg-red-600/5"
    )}>
      { }
      <div className={cn(
        "absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl transition-opacity opacity-0 group-hover:opacity-20",
        color === 'red' ? "bg-red-600" : "bg-white"
      )} />

      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className={cn(
          "p-4 rounded-2xl transition-transform duration-500 group-hover:rotate-12",
          color === 'red' ? "bg-red-600 text-white" : "bg-muted text-muted-foreground"
        )}>
          <Icon className="w-6 h-6" />
        </div>
        {urgent && (
          <Badge className="bg-red-600 text-white font-black animate-pulse border-none">URGENT_EVAC</Badge>
        )}
      </div>

      <div className="relative z-10">
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-1">{label}</p>
        <div className="flex items-baseline gap-2">
          <span className={cn(
            "text-5xl font-black tracking-tighter italic",
            color === 'white' ? "text-foreground" : color === 'red' ? "text-red-600" : "text-foreground"
          )}><CountUp end={value} /></span>
          <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">Tickets</span>
        </div>
        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mt-2">{sub}</p>
      </div>
    </div>
  )
}
