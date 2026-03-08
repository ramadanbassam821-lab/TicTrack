"use client"

import { useState } from "react"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import type { TicketStatus } from "@/lib/types"
import {
    Circle,
    User,
    Settings,
    CheckCircle2,
    FileText,
    Clock,
    Zap,
    ShieldAlert,
    Sparkles,
    TrendingUp,
    RotateCcw
} from "lucide-react"
import { cn } from "@/lib/utils"

interface WorkflowTreeModalProps {
    isOpen: boolean
    onClose: () => void
    currentStatus: TicketStatus
    createdAt: Date
    reopenedAt?: Date
}

const workflowStages = [
    {
        status: "open" as TicketStatus,
        label: "Open",
        icon: ShieldAlert,
        description: "Ticket created",
        color: "from-pink-500 to-rose-600",
        glowColor: "shadow-pink-500/50",
        textColor: "text-pink-400"
    },
    {
        status: "reopened" as TicketStatus,
        label: "Reopened",
        icon: RotateCcw,
        description: "Ticket reopened",
        color: "from-orange-500 to-red-600",
        glowColor: "shadow-orange-500/50",
        textColor: "text-orange-400"
    },
    {
        status: "in-progress" as TicketStatus,
        label: "In Progress",
        icon: Settings,
        description: "Active repair",
        color: "from-blue-500 to-cyan-600",
        glowColor: "shadow-blue-500/50",
        textColor: "text-blue-400"
    },
    {
        status: "waiting-external" as TicketStatus,
        label: "Waiting External",
        icon: Clock,
        description: "Sent for repair",
        color: "from-amber-500 to-orange-600",
        glowColor: "shadow-amber-500/50",
        textColor: "text-amber-400"
    },
    {
        status: "resolved" as TicketStatus,
        label: "Resolved",
        icon: CheckCircle2,
        description: "Issue fixed",
        color: "from-emerald-500 to-green-600",
        glowColor: "shadow-emerald-500/50",
        textColor: "text-emerald-400"
    },
    {
        status: "closed" as TicketStatus,
        label: "Closed",
        icon: Sparkles,
        description: "Completed",
        color: "from-amber-500 to-yellow-600",
        glowColor: "shadow-amber-500/50",
        textColor: "text-amber-400"
    },
]

export default function WorkflowTreeModal({ isOpen, onClose, currentStatus, reopenedAt }: WorkflowTreeModalProps) {
    const filteredStages = workflowStages.filter(stage =>
        stage.status !== "reopened" || reopenedAt
    )
    const currentStageIndex = filteredStages.findIndex(stage => stage.status === currentStatus)

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-6xl bg-background border-4 border-border p-0 overflow-hidden">
                { }
                <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-muted/20 opacity-90" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,0,0.1),transparent_50%)] animate-pulse" />

                { }
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <div
                            key={i}
                            className="absolute w-1 h-1 bg-foreground/10 rounded-full animate-float"
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${5 + Math.random() * 5}s`
                            }}
                        />
                    ))}
                </div>

                { }
                <div className="relative bg-gradient-to-r from-red-600/5 via-purple-600/5 to-blue-600/5 border-b-4 border-border p-8">
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <div className="p-4 bg-gradient-to-br from-red-600 to-pink-600 rounded-2xl shadow-2xl shadow-red-600/50 animate-pulse">
                                <Zap className="w-8 h-8 text-white" />
                            </div>
                            <div className="absolute inset-0 bg-red-500/30 rounded-2xl blur-xl animate-ping" />
                        </div>
                        <div>
                            <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-foreground via-red-500 to-purple-500 tracking-tight">
                                Workflow Journey
                            </h2>
                            <p className="text-sm text-muted-foreground font-bold mt-1 flex items-center gap-2">
                                <TrendingUp className="w-4 h-4" />
                                Live Ticket Progression Tracker
                            </p>
                        </div>
                    </div>
                </div>

                { }
                <div className="relative p-12">
                    <div className={`grid gap-4`} style={{ gridTemplateColumns: `repeat(${filteredStages.length}, minmax(0, 1fr))` }}>
                        {filteredStages.map((stage, index) => {
                            const isActive = index === currentStageIndex
                            const isCompleted = index < currentStageIndex
                            const Icon = stage.icon

                            return (
                                <div key={stage.status} className="relative">
                                    { }
                                    <div className={cn(
                                        "relative p-6 rounded-3xl border-4 transition-all duration-700 group",
                                        isActive && "scale-110 border-foreground shadow-2xl",
                                        isCompleted && "border-border opacity-80 hover:opacity-100",
                                        !isActive && !isCompleted && "border-border/50 opacity-50"
                                    )}>
                                        { }
                                        <div className={cn(
                                            "absolute inset-0 rounded-3xl transition-all duration-700",
                                            isActive ? `bg-gradient-to-br ${stage.color} animate-pulse` : "bg-card"
                                        )} />

                                        { }
                                        {isActive && (
                                            <div className={cn(
                                                "absolute inset-0 rounded-3xl blur-2xl -z-10 animate-pulse",
                                                `bg-gradient-to-br ${stage.color}`
                                            )} />
                                        )}

                                        { }
                                        <div className="relative z-10 flex flex-col items-center gap-4">
                                            { }
                                            <div className={cn(
                                                "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-700",
                                                isActive && "bg-foreground text-background scale-110 shadow-2xl",
                                                isCompleted && "bg-foreground text-background",
                                                !isActive && !isCompleted && "bg-muted text-muted-foreground"
                                            )}>
                                                {isCompleted ? (
                                                    <CheckCircle2 className="w-10 h-10 animate-bounce" />
                                                ) : (
                                                    <Icon className={cn("w-10 h-10", isActive && "animate-spin-slow")} />
                                                )}
                                            </div>

                                            { }
                                            <div className="text-center">
                                                <h3 className={cn(
                                                    "text-lg font-black tracking-tight transition-colors mb-1",
                                                    isActive && "text-white",
                                                    isCompleted && "text-white",
                                                    !isActive && !isCompleted && "text-muted-foreground"
                                                )}>
                                                    {stage.label}
                                                </h3>
                                                <p className={cn(
                                                    "text-xs font-medium",
                                                    isActive && "text-white/80",
                                                    isCompleted && "text-white/60",
                                                    !isActive && !isCompleted && "text-muted-foreground/30"
                                                )}>
                                                    {stage.description}
                                                </p>
                                            </div>

                                            { }
                                            {isActive && (
                                                <Badge className="bg-foreground text-background font-black text-[10px] px-3 py-1 rounded-full animate-pulse">
                                                    ACTIVE NOW
                                                </Badge>
                                            )}
                                            {isCompleted && (
                                                <Badge className="bg-emerald-500 text-white font-bold text-[10px] px-3 py-1 rounded-full">
                                                    ✓ DONE
                                                </Badge>
                                            )}
                                        </div>

                                        { }
                                        {index < filteredStages.length - 1 && (
                                            <div className="absolute top-1/2 -right-3 w-6 h-1 -translate-y-1/2 z-20">
                                                <div className={cn(
                                                    "h-full rounded-full transition-all duration-700",
                                                    isCompleted ? "bg-foreground animate-pulse" : "bg-border"
                                                )} />
                                            </div>
                                        )}
                                    </div>

                                    { }
                                    {isActive && (
                                        <div className="absolute inset-0 pointer-events-none">
                                            {[...Array(8)].map((_, i) => (
                                                <div
                                                    key={i}
                                                    className={cn(
                                                        "absolute w-2 h-2 rounded-full animate-float-random",
                                                        `bg-gradient-to-br ${stage.color}`
                                                    )}
                                                    style={{
                                                        left: `${30 + Math.random() * 40}%`,
                                                        top: `${20 + Math.random() * 60}%`,
                                                        animationDelay: `${Math.random() * 2}s`,
                                                        animationDuration: `${2 + Math.random() * 2}s`
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>

                    { }
                    <div className="mt-12 bg-card/50 backdrop-blur-xl border-4 border-border rounded-3xl p-8">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-foreground to-muted-foreground uppercase tracking-wider">
                                Overall Progress
                            </span>
                            <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                                {filteredStages.length > 1 ? Math.round((currentStageIndex / (filteredStages.length - 1)) * 100) : 0}%
                            </span>
                        </div>

                        <div className="relative h-6 bg-muted rounded-full overflow-hidden shadow-inner">
                            { }
                            <div className="absolute inset-0 bg-gradient-to-r from-muted/50 via-muted to-muted/50 bg-[length:200%_100%] animate-shimmer" />

                            { }
                            <div
                                className="relative h-full bg-gradient-to-r from-pink-500 via-purple-500 via-blue-500 via-emerald-500 to-amber-500 transition-all duration-1000 ease-out rounded-full shadow-2xl bg-[length:200%_100%] animate-shimmer"
                                style={{ width: `${filteredStages.length > 1 ? (currentStageIndex / (filteredStages.length - 1)) * 100 : 0}%` }}
                            />

                            { }
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent bg-[length:200%_100%] animate-shimmer" />
                        </div>

                        { }
                        <div className="grid grid-cols-3 gap-4 mt-6">
                            <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <Clock className="w-4 h-4" />
                                    <span className="text-xs font-black uppercase">Completed</span>
                                </div>
                                <span className="text-2xl font-black text-emerald-400">{currentStageIndex}</span>
                                <span className="text-muted-foreground/60 text-sm font-bold"> / {filteredStages.length} stages</span>
                            </div>

                            <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <Zap className="w-4 h-4" />
                                    <span className="text-xs font-black uppercase">Current</span>
                                </div>
                                <span className="text-2xl font-black text-foreground">{filteredStages[currentStageIndex]?.label}</span>
                            </div>

                            <div className="bg-muted/50 rounded-2xl p-4 border-2 border-border">
                                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                                    <TrendingUp className="w-4 h-4" />
                                    <span className="text-xs font-black uppercase">Remaining</span>
                                </div>
                                <span className="text-2xl font-black text-amber-400">{filteredStages.length - currentStageIndex - 1}</span>
                                <span className="text-muted-foreground/60 text-sm font-bold"> stages</span>
                            </div>
                        </div>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

interface WorkflowTeaserProps {
    currentStatus: TicketStatus
    reopenedAt?: Date
    onClick: () => void
}

export function WorkflowTeaser({ currentStatus, reopenedAt, onClick }: WorkflowTeaserProps) {
    const filteredStages = workflowStages.filter(stage =>
        stage.status !== "reopened" || reopenedAt
    )
    const currentStage = filteredStages.find(s => s.status === currentStatus)
    const currentIndex = filteredStages.findIndex(s => s.status === currentStatus)
    const Icon = currentStage?.icon || Circle

    return (
        <div
            onClick={onClick}
            className="relative bg-gradient-to-br from-card via-card/95 to-muted/20 border-2 border-border rounded-3xl p-6 cursor-pointer transition-all duration-500 hover:border-red-500/50 hover:shadow-2xl hover:shadow-red-600/20 hover:scale-[1.02] group overflow-hidden"
        >
            { }
            <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-purple-950/20 to-blue-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,0,0.1),transparent_70%)] animate-pulse" />

            <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-5">
                    { }
                    <div className="relative">
                        <div className={cn(
                            "w-16 h-16 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-all duration-500",
                            `bg-gradient-to-br ${currentStage?.color}`
                        )}>
                            <Icon className="w-8 h-8 text-white" />
                        </div>
                        <div className={cn(
                            "absolute inset-0 rounded-2xl blur-xl opacity-50 animate-pulse",
                            `bg-gradient-to-br ${currentStage?.color}`
                        )} />
                    </div>

                    <div>
                        <p className="text-xs font-black text-muted-foreground/60 uppercase tracking-wider mb-1.5 flex items-center gap-2">
                            <Sparkles className="w-3 h-3" />
                            Current Workflow Stage
                        </p>
                        <p className="text-2xl font-black text-foreground mb-1">{currentStage?.label}</p>
                        <p className="text-sm text-muted-foreground font-medium">{currentStage?.description}</p>
                    </div>
                </div>

                { }
                <div className="flex flex-col items-end gap-3">
                    <div className="flex items-center gap-2">
                        {filteredStages.map((stage, i) => (
                            <div
                                key={i}
                                className={cn(
                                    "rounded-full transition-all duration-500",
                                    i < currentIndex && "w-3 h-3 bg-white shadow-lg",
                                    i === currentIndex && `w-4 h-4 bg-gradient-to-br ${stage.color} shadow-2xl ${stage.glowColor} animate-pulse`,
                                    i > currentIndex && "w-2 h-2 bg-zinc-700"
                                )}>
                            </div>
                        ))}
                    </div>

                    <p className="text-xs text-muted-foreground font-bold group-hover:text-red-400 transition-colors flex items-center gap-2">
                        Click to view full journey
                        <Zap className="w-3 h-3 group-hover:animate-bounce" />
                    </p>
                </div>
            </div>
        </div>
    )
}
