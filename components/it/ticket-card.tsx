"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { Ticket, TicketStatus, Priority } from "@/lib/types"
import {
  AlertCircle,
  Download,
  User,
  Monitor,
  Tag,
  Clock,
  GraduationCap,
  ChevronDown,
  RotateCcw,
  CheckCircle2,
  Archive
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Workflow stages for the tracker (5 stages)
const workflowStages: { status: TicketStatus; label: string; icon: any }[] = [
  { status: "open", label: "Open", icon: AlertCircle },
  { status: "reopened", label: "Reopened", icon: RotateCcw },
  { status: "in-progress", label: "In Progress", icon: Monitor },
  { status: "waiting-external", label: "Waiting External", icon: Clock },
  { status: "resolved", label: "Resolved", icon: CheckCircle2 },
  { status: "closed", label: "Closed", icon: Archive },
]

// Simple icon placeholders - icons are now in the workflow modal
const StatusIcon = AlertCircle
const AssignedIcon = User
const ProgressIcon = Monitor
const ResolvedIcon = AlertCircle
const ClosedIcon = AlertCircle

const statusConfig: Record<TicketStatus, { label: string; color: string; icon: any; order: number }> = {
  open: { label: "NEW", color: "bg-red-600 text-white", icon: StatusIcon, order: 0 },
  reopened: { label: "REOPENED", color: "bg-purple-600 text-white", icon: RotateCcw, order: 1 },
  assigned: { label: "ASSIGNED", color: "bg-orange-600 text-white", icon: AssignedIcon, order: 2 },
  "in-progress": { label: "IN PROGRESS", color: "bg-red-500 text-white", icon: ProgressIcon, order: 3 },
  "waiting-external": { label: "WAITING EXTERNAL", color: "bg-amber-600 text-white", icon: Clock, order: 4 },
  resolved: { label: "RESOLVED", color: "bg-white text-black", icon: ResolvedIcon, order: 5 },
  closed: { label: "CLOSED", color: "bg-zinc-900 text-zinc-400", icon: ClosedIcon, order: 6 },
}

const priorityConfig: Record<Priority, { label: string; color: string }> = {
  low: { label: "Low", color: "text-zinc-500 border-zinc-700" },
  medium: { label: "Medium", color: "text-zinc-300 border-zinc-600" },
  high: { label: "High", color: "text-red-400 border-red-800" },
  critical: { label: "Critical", color: "text-red-600 border-red-600" },
}



interface TicketCardProps {
  ticket: Ticket
  onUpdate: (updatedTicket: Ticket) => void
}

export default function TicketCard({ ticket, onUpdate }: TicketCardProps) {
  const [expanded, setExpanded] = useState(false)

  const isOverdue = useMemo(() => {
    const startTime = (ticket.status === "reopened" && ticket.reopenedAt)
      ? new Date(ticket.reopenedAt).getTime()
      : new Date(ticket.createdAt).getTime();

    if (ticket.status !== "open" && ticket.status !== "reopened") return false;

    const now = new Date().getTime()
    const diffMinutes = (now - startTime) / (1000 * 60)
    return diffMinutes > 15
  }, [ticket.status, ticket.createdAt, ticket.reopenedAt])

  const isLatePickup = useMemo(() => {
    if (ticket.status !== "resolved") return false
    const updatedTime = new Date(ticket.updatedAt).getTime()
    const now = new Date().getTime()
    const diffHours = (now - updatedTime) / (1000 * 60 * 60)
    return diffHours > 24
  }, [ticket.status, ticket.updatedAt])

  const handleDownloadReport = () => {
    if (!ticket.reportFile) return
    const element = document.createElement("a")
    element.setAttribute("href", "data:text/csv;charset=utf-8," + encodeURIComponent(ticket.reportFile.data))
    element.setAttribute("download", ticket.reportFile.name)
    element.style.display = "none"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const status = statusConfig[ticket.status] || statusConfig.open
  const priority = (ticket.priority && priorityConfig[ticket.priority]) || priorityConfig.medium

  // Get current stage index
  const currentStageIndex = workflowStages.findIndex(stage => stage.status === ticket.status)

  return (
    <>
      <Card className={cn(
        "relative overflow-hidden border-2 transition-all duration-500 group cursor-pointer",
        expanded
          ? "rounded-3xl border-red-600/30 bg-zinc-900/80 shadow-2xl shadow-red-900/20 mb-8"
          : "rounded-2xl border-zinc-800/50 bg-zinc-900/40 hover:border-red-500/40 hover:shadow-xl mb-3",
        isOverdue && "border-red-600/50 bg-red-950/10"
      )}>

        <CardHeader className="p-6 pb-5" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-start justify-between gap-4">

            {/* Left: Main Info */}
            <div className="flex-1 space-y-3">
              {/* ID & Status Badges */}
              <div className="flex items-center gap-2 flex-wrap">
                {isLatePickup && (
                  <Badge className="px-3 py-1 bg-amber-600 text-white rounded-lg font-bold text-[10px] tracking-wide animate-pulse">
                    DIDN'T PICKUP YET
                  </Badge>
                )}
                <div className="px-3 py-1 bg-red-600 text-white rounded-lg font-black text-xs tracking-wider shadow-md shadow-red-600/30">
                  {ticket.id}
                </div>
                <Badge className={cn("px-3 py-1 rounded-lg font-bold text-[10px] tracking-wide border-none", status.color)}>
                  {status.label}
                </Badge>
                {isOverdue && (
                  <Badge className="px-3 py-1 bg-red-600 text-white rounded-lg font-bold text-[10px] tracking-wide animate-pulse">
                    OVERDUE
                  </Badge>
                )}
              </div>

              {/* Student Name - HERO */}
              <h3 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-none group-hover:text-red-500 transition-colors">
                {ticket.studentName}
              </h3>

              {/* Student Details */}
              <div className="flex items-center gap-3 text-zinc-500 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>{ticket.studentId || 'N/A'}</span>
                </div>
                <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                <span className="text-zinc-400">{ticket.studentEmail}</span>
              </div>
            </div>

            {/* Right: Priority & Expand */}
            <div className="flex items-center gap-3">
              <div className={cn(
                "hidden md:flex flex-col items-end px-4 py-2 border-2 rounded-xl",
                priority.color
              )}>
                <span className="text-[9px] font-black uppercase tracking-wider opacity-60">Priority</span>
                <span className="text-sm font-black uppercase tracking-tight">{priority.label}</span>
              </div>

              <div className={cn(
                "p-3 rounded-xl transition-all",
                expanded ? "rotate-180 bg-red-600 text-white" : "bg-zinc-800 text-zinc-400 group-hover:bg-zinc-700"
              )}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </CardHeader>

        {/* Expanded Content */}
        {expanded && (
          <CardContent className="px-6 pb-6 space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">

            {/* Quick Info Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <InfoBox icon={GraduationCap} label="Grade" value={ticket.year} />
              <InfoBox icon={Monitor} label="Device" value={ticket.deviceType} />
              <InfoBox icon={Tag} label="Category" value={ticket.issueCategory} />
              <InfoBox icon={Clock} label="Created" value={new Date(ticket.createdAt).toLocaleDateString()} />
            </div>

            {/* Issue Description */}
            <div className="bg-black/40 border border-zinc-800/50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-xs font-black text-zinc-500 uppercase tracking-wider">Issue Description</span>
              </div>
              <p className="text-white text-sm leading-relaxed">{ticket.issueDescription}</p>
            </div>

            {/* Tags */}
            {ticket.tags && ticket.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-zinc-600" />
                {ticket.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-zinc-800/50 border border-zinc-700 rounded-lg text-xs font-bold text-zinc-400">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {ticket.reportFile && (
                <Button
                  variant="outline"
                  className="w-full h-12 border-2 border-zinc-700 hover:border-red-600 hover:bg-red-600/10 font-bold rounded-xl"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDownloadReport()
                  }}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Report
                </Button>
              )}

              <Link href={`/it/update/${ticket.id}`} onClick={(e) => e.stopPropagation()} className={cn("w-full", !ticket.reportFile && "col-span-2")}>
                <Button className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-lg shadow-red-600/20 transition-all">
                  Update Status
                </Button>
              </Link>
            </div>

            {/* WORKFLOW STATUS TRACKER */}
            <div className="bg-gradient-to-br from-zinc-900/60 to-black/60 border border-zinc-800/50 rounded-2xl p-6 mt-4">
              <div className="flex items-center gap-2 mb-6">
                <Monitor className="w-4 h-4 text-red-500" />
                <span className="text-xs font-black text-zinc-500 uppercase tracking-wider">Workflow Status</span>
              </div>

              <div className="relative">
                {/* Progress Line */}
                <div className="absolute top-5 left-0 right-0 h-0.5 bg-zinc-800" />
                <div
                  className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 transition-all duration-1000 ease-out"
                  style={{ width: `${(currentStageIndex / (workflowStages.length - 1)) * 100}%` }}
                />

                {/* Stages */}
                <div className="relative flex justify-between">
                  {workflowStages.map((stage, index) => {
                    const isActive = index === currentStageIndex
                    const isCompleted = index < currentStageIndex
                    const Icon = stage.icon

                    return (
                      <div key={stage.status} className="flex flex-col items-center gap-3 relative">
                        {/* Stage Dot/Icon */}
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 relative z-10",
                          isActive && "bg-red-600 text-white shadow-lg shadow-red-600/50 animate-pulse scale-110",
                          isCompleted && "bg-white text-black",
                          !isActive && !isCompleted && "bg-zinc-800 text-zinc-600 border-2 border-zinc-700"
                        )}>
                          {isCompleted ? (
                            <AlertCircle className="w-5 h-5" />
                          ) : (
                            <Icon className="w-5 h-5" />
                          )}
                        </div>

                        {/* Stage Label */}
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-wide text-center whitespace-nowrap transition-colors",
                          isActive && "text-red-500",
                          isCompleted && "text-white",
                          !isActive && !isCompleted && "text-zinc-600"
                        )}>
                          {stage.label}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>


          </CardContent>
        )}
      </Card>

    </>
  )
}

// Helper component for info boxes
function InfoBox({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="bg-zinc-800/30 border border-zinc-800/50 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-[9px] font-black text-zinc-600 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-bold text-white capitalize truncate">{value}</p>
    </div>
  )
}
