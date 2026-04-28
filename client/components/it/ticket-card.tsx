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
  Archive,
  Hash,
  Truck,
  XCircle,
  Banknote
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import WorkflowTreeModal from "@/components/it/workflow-tree-modal"

const workflowStages: { status: TicketStatus; label: string; icon: any }[] = [
  { status: "open", label: "Open", icon: AlertCircle },
  { status: "reopened", label: "Reopened", icon: RotateCcw },
  { status: "in-progress", label: "In Progress", icon: Monitor },
  { status: "waiting-external", label: "Waiting External", icon: Clock },
  { status: "resolved", label: "Resolved", icon: CheckCircle2 },
  { status: "closed", label: "Closed", icon: Archive },
]

const StatusIcon = AlertCircle
const AssignedIcon = User
const ProgressIcon = Monitor
const ResolvedIcon = AlertCircle
const ClosedIcon = AlertCircle

const statusConfig: Record<TicketStatus, { label: string; color: string; cardClass: string; icon: any; order: number }> = {
  open: {
    label: "NEW",
    color: "bg-red-600 text-white",
    cardClass: "border-red-600/30 bg-red-50/50 dark:bg-red-950/20",
    icon: StatusIcon,
    order: 0
  },
  reopened: {
    label: "REOPENED",
    color: "bg-purple-600 text-white",
    cardClass: "border-purple-600/30 bg-purple-50/50 dark:bg-purple-950/20",
    icon: RotateCcw,
    order: 1
  },
  assigned: {
    label: "ASSIGNED",
    color: "bg-orange-600 text-white",
    cardClass: "border-orange-600/30 bg-orange-50/50 dark:bg-orange-950/20",
    icon: AssignedIcon,
    order: 2
  },
  "in-progress": {
    label: "IN PROGRESS",
    color: "bg-red-500 text-white",
    cardClass: "border-red-500/30 bg-card/60 dark:bg-red-900/10",
    icon: ProgressIcon,
    order: 3
  },
  "waiting-external": {
    label: "WAITING EXTERNAL",
    color: "bg-amber-600 text-white",
    cardClass: "border-amber-600/30 bg-amber-50/50 dark:bg-amber-950/20",
    icon: Clock,
    order: 4
  },
  resolved: {
    label: "RESOLVED",
    color: "bg-emerald-600 text-white",
    cardClass: "border-emerald-600/30 bg-emerald-50/50 dark:bg-emerald-950/20",
    icon: ResolvedIcon,
    order: 5
  },
  closed: {
    label: "CLOSED",
    color: "bg-muted text-muted-foreground",
    cardClass: "border-border/50 bg-muted/20 opacity-70",
    icon: ClosedIcon,
    order: 6
  },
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
  const [showWorkflow, setShowWorkflow] = useState(false)

  const filteredStages = useMemo(() => {
    return workflowStages.filter(stage => stage.status !== "reopened" || ticket.reopenedAt)
  }, [ticket.reopenedAt])

  const currentStageIndex = filteredStages.findIndex((s) => s.status === ticket.status)
  const status = statusConfig[ticket.status] || statusConfig.open
  const priority = priorityConfig[ticket.priority || "medium"]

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

  return (
    <>
      <Card className={cn(
        "relative overflow-hidden border-2 transition-all duration-500 group cursor-pointer font-roboto",
        expanded
          ? cn("rounded-3xl mb-8 border-red-600/40", status.cardClass.replace("bg-", "bg-opacity-90 bg-"))
          : cn("rounded-2xl  mb-3", status.cardClass),
        isOverdue && "border-red-600/50 bg-red-950/10"
      )}>

        <CardHeader className="p-6 pb-5" onClick={() => setExpanded(!expanded)}>
          <div className="flex items-start justify-between gap-4">

            { }
            <div className="flex-1 space-y-3">
              { }
              <div className="flex items-center gap-2 flex-wrap">
                {isLatePickup && (
                  <Badge className="px-3 py-1 bg-amber-600 text-white rounded-lg font-bold text-[10px] tracking-wide animate-pulse">
                    DIDN'T PICKUP YET
                  </Badge>
                )}
                <div className="px-3 py-1 bg-red-600 text-white rounded-lg font-black text-xs tracking-wider font-mono">
                  {ticket.id}
                </div>
                <Badge className={cn("px-3 py-1 rounded-lg font-bold text-[10px] tracking-wide border-none", status.color)}>
                  {status.label}
                </Badge>
                {/* Approval status badge for external tickets */}
                {ticket.status === "waiting-external" && (
                  <>
                    {ticket.approvalStatus === "approved" && (
                      <Badge className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[10px] tracking-wide flex items-center gap-1.5 border-none">
                        <Banknote className="w-3 h-3" />
                        APPROVED
                      </Badge>
                    )}
                    {ticket.approvalStatus === "rejected" && (
                      <Badge className="px-3 py-1 bg-rose-700 text-white rounded-lg font-bold text-[10px] tracking-wide flex items-center gap-1.5 border-none">
                        <XCircle className="w-3 h-3" />
                        REJECTED
                      </Badge>
                    )}
                    {(!ticket.approvalStatus || ticket.approvalStatus === "pending") && (
                      <Badge className="px-3 py-1 bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-lg font-bold text-[10px] tracking-wide flex items-center gap-1.5 animate-pulse">
                        <Truck className="w-3 h-3" />
                        AWAITING APPROVAL
                      </Badge>
                    )}
                  </>
                )}
                {isOverdue && (
                  <Badge className="px-3 py-1 bg-red-600 text-white rounded-lg font-bold text-[10px] tracking-wide animate-pulse">
                    OVERDUE
                  </Badge>
                )}
              </div>

              { }
              <h3 className="text-3xl md:text-4xl font-black text-foreground tracking-tight leading-none group-hover:text-red-500 transition-colors">
                {ticket.studentName}
              </h3>

              { }
              <div className="flex items-center gap-3 text-muted-foreground text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" />
                  <span>{ticket.studentId || 'N/A'}</span>
                </div>
                <span className="w-1 h-1 bg-border rounded-full" />
                <span className="text-muted-foreground/80">{ticket.studentEmail}</span>
              </div>
            </div>

            { }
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
                expanded ? "rotate-180 bg-red-600 text-white" : "bg-muted text-muted-foreground group-hover:bg-muted/80"
              )}>
                <ChevronDown className="w-5 h-5" />
              </div>
            </div>
          </div>
        </CardHeader>

        { }
        {expanded && (
          <CardContent className="px-6 pb-6 space-y-6 animate-in fade-in slide-in-from-top-2 duration-500">

            { }
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <InfoBox icon={GraduationCap} label="Grade" value={ticket.year} />
              <InfoBox icon={Monitor} label="Device" value={ticket.deviceType} />
              <InfoBox icon={Hash} label="Host Name" value={ticket.hostName || "N/A"} />
              <InfoBox icon={Tag} label="Category" value={ticket.issueCategory} />
              <InfoBox icon={Clock} label="Created" value={new Date(ticket.createdAt).toLocaleDateString()} />
            </div>

            { }
            <div className="bg-muted/40 border border-border/50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-red-500" />
                <span className="text-xs font-black text-muted-foreground uppercase tracking-wider">Issue Description</span>
              </div>
              <p className="text-foreground text-sm leading-relaxed">{ticket.issueDescription}</p>
            </div>

            { }
            {ticket.tags && ticket.tags.length > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-muted-foreground" />
                {ticket.tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-muted/50 border border-border rounded-lg text-xs font-bold text-muted-foreground">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* External repair info panel */}
            {ticket.status === "waiting-external" && (
              <div className={cn(
                "rounded-2xl p-5 border-2",
                ticket.approvalStatus === "approved"
                  ? "bg-emerald-950/20 border-emerald-800/30"
                  : ticket.approvalStatus === "rejected"
                    ? "bg-rose-950/20 border-rose-800/30"
                    : "bg-amber-950/10 border-amber-800/20"
              )}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Truck className={cn("w-4 h-4",
                      ticket.approvalStatus === "approved" ? "text-emerald-500" :
                      ticket.approvalStatus === "rejected" ? "text-rose-500" : "text-amber-500"
                    )} />
                    <span className="text-xs font-black text-muted-foreground uppercase tracking-wider">External Repair</span>
                  </div>
                  {ticket.approvalStatus === "approved" && ticket.repairCost !== undefined && (
                    <span className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-black text-xs flex items-center gap-1.5">
                      <Banknote className="w-3.5 h-3.5" />
                      EGP {ticket.repairCost.toLocaleString()}
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {ticket.externalRepairCompany && (
                    <div className="bg-background/40 rounded-xl p-3">
                      <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-wider mb-1">Vendor</p>
                      <p className="text-sm font-bold text-foreground">{ticket.externalRepairCompany}</p>
                    </div>
                  )}
                  {ticket.externalTrackingNumber && (
                    <div className="bg-background/40 rounded-xl p-3">
                      <p className="text-[10px] font-black text-muted-foreground/60 uppercase tracking-wider mb-1">Tracking #</p>
                      <p className="text-sm font-bold font-mono text-foreground">{ticket.externalTrackingNumber}</p>
                    </div>
                  )}
                </div>
                {ticket.approvalStatus === "rejected" && ticket.rejectionReason && (
                  <div className="mt-3 p-3 bg-rose-950/30 border border-rose-800/30 rounded-xl">
                    <p className="text-[10px] font-black text-rose-500 uppercase tracking-wider mb-1">Rejection Reason</p>
                    <p className="text-sm text-rose-200/80 font-medium">"{ticket.rejectionReason}"</p>
                  </div>
                )}
              </div>
            )}

            { }
            <div className="grid grid-cols-2 gap-3 pt-2">
              {ticket.reportFile && (
                <Button
                  variant="outline"
                  className="w-full h-12 border-2 border-border hover:border-red-600 hover:bg-red-600/10 font-bold rounded-xl"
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
                <Button className="w-full h-12 bg-red-600 hover:bg-red-700 text-white font-black rounded-xl shadow-red-600/20 transition-all">
                  Update Status
                </Button>
              </Link>
            </div>

            { }
            <div className="bg-gradient-to-br from-card/60 to-muted/60 border border-border/50 rounded-2xl p-6 mt-4">
              <div className="flex items-center gap-2 mb-6">
                <Monitor className="w-4 h-4 text-red-500" />
                <span className="text-xs font-black text-muted-foreground uppercase tracking-wider">Workflow Status</span>
              </div>

              <div className="relative">
                { }
                <div className="absolute top-5 left-0 right-0 h-0.5 bg-border" />
                <div
                  className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-red-600 to-red-500 transition-all duration-1000 ease-out"
                  style={{ width: `${filteredStages.length > 1 ? (currentStageIndex / (filteredStages.length - 1)) * 100 : 0}%` }}
                />

                {/* Stages */}
                <div className="relative flex justify-between">
                  {filteredStages.map((stage, index) => {
                    const isActive = index === currentStageIndex
                    const isCompleted = index < currentStageIndex
                    const Icon = stage.icon

                    return (
                      <div key={stage.status} className="flex flex-col items-center gap-3 relative">
                        { }
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 relative z-10",
                          isActive && "bg-red-600 text-white shadow-red-600/50 animate-pulse scale-110",
                          isCompleted && "bg-foreground text-background",
                          !isActive && !isCompleted && "bg-muted text-muted-foreground border-2 border-border"
                        )}>
                          {isCompleted ? (
                            <AlertCircle className="w-5 h-5" />
                          ) : (
                            <Icon className="w-5 h-5" />
                          )}
                        </div>

                        { }
                        <span className={cn(
                          "text-[10px] font-bold uppercase tracking-wide text-center whitespace-nowrap transition-colors",
                          isActive && "text-red-500",
                          isCompleted && "text-foreground",
                          !isActive && !isCompleted && "text-muted-foreground/50"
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

      <WorkflowTreeModal
        isOpen={showWorkflow}
        onClose={() => setShowWorkflow(false)}
        currentStatus={ticket.status}
        createdAt={new Date(ticket.createdAt)}
        reopenedAt={ticket.reopenedAt ? new Date(ticket.reopenedAt) : undefined}
      />
    </>
  )
}

function InfoBox({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="bg-muted/30 border border-border/50 rounded-xl p-3">
      <div className="flex items-center gap-2 mb-1">
        <Icon className="w-3.5 h-3.5 text-muted-foreground/60" />
        <span className="text-[9px] font-black text-muted-foreground/60 uppercase tracking-wide">{label}</span>
      </div>
      <p className="text-sm font-bold text-foreground capitalize truncate">{value}</p>
    </div>
  )
}
