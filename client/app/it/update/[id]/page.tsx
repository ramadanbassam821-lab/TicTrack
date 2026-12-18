"use client"

import { useState, useEffect, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
    ArrowLeft, Save, CheckCircle2, Clock,
    AlertCircle, Monitor, User, Tag,
    ShieldAlert, Settings, FileText, Check,
    X, AlertTriangle, Truck, Hash, RotateCcw
} from "lucide-react"
import { getTicketById, updateTicket } from "@/lib/api/tickets"
import type { Ticket, TicketStatus, Priority } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useFireworksStore } from "@/lib/fireworks-store"
import { TicketPriorityBadge, TicketStatusBadge } from "@/components/ticket-status-badge"
import { useI18n } from "@/lib/i18n"

const statusOptions = [
    { value: "open", label: "Open", icon: ShieldAlert, color: "bg-red-600", desc: "Ticket created, awaiting action" },
    { value: "reopened", label: "Reopened", icon: RotateCcw, color: "bg-purple-600", desc: "Ticket reopened after resolution" },
    { value: "in-progress", label: "In Progress", icon: Settings, color: "bg-blue-600", desc: "Actively being worked on" },
    { value: "waiting-external", label: "Waiting External", icon: Truck, color: "bg-amber-600", desc: "Device sent for external repair" },
    { value: "resolved", label: "Resolved", icon: CheckCircle2, color: "bg-emerald-600", desc: "Issue fixed, ready to close" },
    { value: "closed", label: "Closed", icon: FileText, color: "bg-zinc-800", desc: "Ticket archived" },
]

const priorityOptions = [
    { value: "low", label: "Low", color: "text-zinc-500" },
    { value: "medium", label: "Medium", color: "text-blue-400" },
    { value: "high", label: "High", color: "text-amber-400" },
    { value: "critical", label: "Critical", color: "text-red-500" },
]

export default function UpdateTicketPage() {
    const { t } = useI18n()
    const params = useParams()
    const router = useRouter()
    const [ticket, setTicket] = useState<Ticket | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const [status, setStatus] = useState<TicketStatus>("open")
    const [priority, setPriority] = useState<Priority>("low")
    const [notes, setNotes] = useState("")
    const [internalNotes, setInternalNotes] = useState("")
    const [tags, setTags] = useState<string[]>([])
    const [tagInput, setTagInput] = useState("")

    const [isExternal, setIsExternal] = useState(false)
    const [externalCompany, setExternalCompany] = useState("")
    const [trackingNumber, setTrackingNumber] = useState("")
    const [estimatedRepairTime, setEstimatedRepairTime] = useState("")

    useEffect(() => {
        const loadTicket = async () => {
            if (params.id) {
                const foundTicket = await getTicketById(params.id as string)
                if (foundTicket) {
                    setTicket(foundTicket)
                    setStatus(foundTicket.status)
                    setPriority(foundTicket.priority || "low")
                    setNotes(foundTicket.notes || "")
                    setInternalNotes(foundTicket.internalNotes || "")
                    setTags(foundTicket.tags || [])
                    setIsExternal(foundTicket.isExternal || false)
                    setExternalCompany(foundTicket.externalRepairCompany || "")
                    setTrackingNumber(foundTicket.externalTrackingNumber || "")
                    setEstimatedRepairTime(foundTicket.estimatedRepairTime || "")
                }
                setLoading(false)
            }
        }
        loadTicket()
    }, [params.id])



    const handleSave = async () => {
        if (!ticket) return
        setSaving(true)

        try {
            await updateTicket(ticket.id, {
                status,
                priority,
                notes,
                internalNotes,
                tags,
                isExternal: status === "waiting-external" ? true : isExternal,
                externalRepairCompany: externalCompany,
                externalTrackingNumber: trackingNumber,
                estimatedRepairTime,
            })
        } catch (error) {
            console.error("Failed to update ticket:", error)
        }

        if (status === "resolved" || status === "closed") {
            useFireworksStore.getState().trigger(5000)
            router.push("/it")
        } else {

            await new Promise(resolve => setTimeout(resolve, 800))
            router.push("/it")
        }

        if (status !== "resolved" && status !== "closed") {
            setSaving(false)
        }
    }

    const addNewTag = () => {
        const trimmed = tagInput.trim()
        if (trimmed && !tags.includes(trimmed)) {
            setTags([...tags, trimmed])
            // Tags will be persisted when the ticket is saved via handleSave
            setTagInput("")
        }
    }

    const toggleTag = (tag: string) => {
        if (tags.includes(tag)) {
            setTags(tags.filter(t => t !== tag))
        } else {
            setTags([...tags, tag])
        }
    }

    if (loading) return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
        </div>
    )

    if (!ticket) return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground gap-4">
            <AlertCircle className="w-16 h-16 text-red-600" />
            <h1 className="text-2xl font-bold">Ticket Not Found</h1>
            <Button onClick={() => router.push("/it")}>Return to Dashboard</Button>
        </div>
    )

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-red-500/30">



            { }
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-900/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[100px]" />
            </div>

            <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
                <div className="container mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="ghost"
                                onClick={() => router.push("/it")}
                                className="hover:bg-muted rounded-full w-10 h-10 p-0"
                            >
                                <ArrowLeft className="w-5 h-5" />
                            </Button>
                            <div>
                                <div className="flex items-center gap-3">
                                    <h1 className="text-xl font-bold tracking-tight">Ticket Command</h1>
                                    <Badge variant="outline" className="text-muted-foreground border-border bg-muted/50">
                                        {ticket.id}
                                    </Badge>
                                    <TicketStatusBadge status={ticket.status} compact />
                                    <TicketPriorityBadge priority={ticket.priority} compact />
                                </div>
                                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                                    <User className="w-3 h-3" />
                                    {ticket.studentName}
                                    <span className="text-border mx-1">•</span>
                                    <Monitor className="w-3 h-3" />
                                    {ticket.deviceType}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                onClick={() => router.push("/it")}
                                className="border-border bg-transparent hover:bg-muted text-foreground/80 font-bold"
                            >
                                Cancel
                            </Button>
                            <Button
                                onClick={handleSave}
                                disabled={saving}
                                className={cn(
                                    "bg-red-600 hover:bg-red-500 text-white font-bold px-8 shadow-red-900/20 transition-all",
                                    saving && "opacity-50 cursor-not-allowed"
                                )}
                            >
                                {saving ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        <Save className="w-4 h-4 mr-2" />
                                        Save Updates
                                    </>
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-6 py-8 pb-32 max-w-7xl">
                <div className="mb-8 rounded-2xl border border-border bg-card p-5 shadow-sm">
                    <div className="mb-4 flex items-center justify-between gap-4">
                        <div>
                            <p className="text-sm font-semibold text-foreground">{t("ticketProgress")}</p>
                            <p className="text-xs text-muted-foreground">#{ticket.id} · Updated {new Date(ticket.updatedAt).toLocaleString()}</p>
                        </div>
                        <TicketStatusBadge status={status} />
                    </div>
                    <div className="grid grid-cols-4 gap-2" aria-label="Ticket status progress">
                        {[
                            { key: "open", label: t("open") },
                            { key: "in-progress", label: t("underRepair") },
                            { key: "waiting-external", label: t("waitingExternal") },
                            { key: "resolved", label: t("resolved") },
                        ].map((step, index) => {
                            const stageIndex = ["open", "in-progress", "waiting-external", "resolved", "closed"].indexOf(status)
                            const stepIndex = ["open", "in-progress", "waiting-external", "resolved"].indexOf(step.key)
                            const complete = stageIndex >= stepIndex
                            return (
                                <div key={step.key} className="relative">
                                    {index > 0 && <div className={cn("absolute end-1/2 top-2 h-0.5 w-full", complete ? "bg-primary" : "bg-border")} />}
                                    <div className="relative z-10 flex flex-col items-center gap-2">
                                        <span className={cn("h-4 w-4 rounded-full border-2", complete ? "border-primary bg-primary" : "border-border bg-background")} />
                                        <span className={cn("text-center text-[11px] sm:text-xs", complete ? "font-semibold text-foreground" : "text-muted-foreground")}>{step.label}</span>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    { }
                    <div className="lg:col-span-2 space-y-8">

                        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                                    {ticket.studentName?.charAt(0) || "U"}
                                </div>
                                <div>
                                    <p className="font-semibold text-foreground">{ticket.studentName}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(ticket.createdAt).toLocaleString()}</p>
                                </div>
                            </div>
                            <p className="whitespace-pre-wrap text-[15px] leading-7 text-foreground">{ticket.issueDescription}</p>
                            {ticket.tags && ticket.tags.length > 0 && (
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {ticket.tags.map((tag) => (
                                        <span key={tag} className="rounded-full border border-border bg-muted/60 px-2.5 py-1 text-xs font-medium text-muted-foreground">{tag}</span>
                                    ))}
                                </div>
                            )}
                        </div>

                        { }
                        <div className="bg-card/50 backdrop-blur-md rounded-[2rem] border border-border p-8">
                            <h2 className="text-muted-foreground text-xs font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-red-500" />
                                Workflow Status
                            </h2>

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {statusOptions.map((option) => {
                                    const isActive = status === option.value
                                    const Icon = option.icon
                                    return (
                                        <button
                                            key={option.value}
                                            onClick={() => setStatus(option.value as TicketStatus)}
                                            className={cn(
                                                "relative flex flex-col items-start p-5 rounded-2xl border-2 transition-all duration-300 group overflow-hidden text-left",
                                                isActive
                                                    ? "border-red-500 bg-red-500/10 shadow-red-900/20 scale-[1.02]"
                                                    : "border-border bg-muted/40 hover:bg-muted hover:border-border"
                                            )}
                                        >
                                            {isActive && (
                                                <div className="absolute top-3 right-3 w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                                            )}

                                            <div className={cn(
                                                "p-3 rounded-xl mb-3 transition-colors",
                                                isActive ? option.color : "bg-muted text-muted-foreground group-hover:text-foreground"
                                            )}>
                                                <Icon className={cn("w-6 h-6", isActive && "text-white")} />
                                            </div>

                                            <div className="space-y-1">
                                                <span className={cn(
                                                    "block font-black text-sm",
                                                    isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                                                )}>
                                                    {option.label}
                                                </span>
                                                <span className="block text-xs font-medium text-muted-foreground/60 line-clamp-2">
                                                    {option.desc}
                                                </span>
                                            </div>
                                        </button>
                                    )
                                })}
                            </div>
                        </div>

                        { }
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            { }
                            <div className="bg-card/50 backdrop-blur-md rounded-[2rem] border border-border p-8 flex flex-col h-full">
                                <h2 className="text-muted-foreground text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <FileText className="w-4 h-4 text-blue-500" />
                                    Resolution Notes (Public)
                                </h2>
                                <div className="relative flex-1">
                                    <Textarea
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        placeholder="Describe the solution or current status for the student..."
                                        className="w-full h-full min-h-[200px] bg-muted/40 border-2 border-border rounded-xl resize-none focus-visible:ring-blue-500/20 focus-visible:border-blue-500/50 p-4 text-sm font-medium leading-relaxed"
                                    />
                                    <div className="absolute bottom-4 right-4 text-[10px] font-bold text-muted-foreground bg-muted/80 px-2 py-1 rounded">
                                        VISIBLE TO STUDENT
                                    </div>
                                </div>
                            </div>

                            { }
                            <div className="bg-card/50 backdrop-blur-md rounded-[2rem] border border-border p-8 flex flex-col h-full relative overflow-hidden">
                                { }
                                <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
                                    <AlertTriangle className="w-32 h-32" />
                                </div>

                                <h2 className="text-amber-500/80 text-xs font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <ShieldAlert className="w-4 h-4" />
                                    Internal Logs (Private)
                                </h2>
                                <div className="relative flex-1">
                                    <Textarea
                                        value={internalNotes}
                                        onChange={(e) => setInternalNotes(e.target.value)}
                                        placeholder="Technical details, admin notes, hidden observations..."
                                        className="w-full h-full min-h-[200px] bg-amber-950/10 dark:bg-amber-950/10 border-2 border-amber-950/20 rounded-xl resize-none focus-visible:ring-amber-500/20 focus-visible:border-amber-500/30 p-4 text-sm font-medium leading-relaxed text-amber-900 dark:text-amber-100/80 placeholder:text-amber-900/40"
                                    />
                                    <div className="absolute bottom-4 right-4 text-[10px] font-bold text-amber-700 bg-amber-100/40 dark:bg-amber-950/40 px-2 py-1 rounded border border-amber-950/20">
                                        IT STAFF ONLY
                                    </div>
                                </div>
                            </div>
                        </div>

                        { }
                        {(status === "waiting-external" || isExternal) && (
                            <div className="bg-gradient-to-br from-amber-600/5 to-background dark:from-amber-950/30 dark:to-black rounded-[2rem] border-2 border-amber-600/20 dark:border-amber-900/30 p-8 animate-in fade-in slide-in-from-top-4 relative overflow-hidden">
                                { }
                                <div className="absolute top-0 right-0 p-4">
                                    {ticket.approvalStatus === 'approved' ? (
                                        <Badge className="bg-green-600 hover:bg-green-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider">Approved</Badge>
                                    ) : ticket.approvalStatus === 'rejected' ? (
                                        <Badge className="bg-red-600 hover:bg-red-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider">Rejected</Badge>
                                    ) : (
                                        <Badge className="bg-amber-600 hover:bg-amber-700 text-white border-0 px-3 py-1 text-xs font-black uppercase tracking-wider animate-pulse">Payment Pending</Badge>
                                    )}
                                </div>

                                <div className="flex items-center gap-3 mb-6">
                                    <div className="p-2 bg-amber-600 text-white rounded-lg shadow-amber-900/20">
                                        <Truck className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <h2 className="text-amber-500 font-bold text-lg">External Repair Logistics</h2>
                                        <p className="text-amber-500/60 text-xs font-medium uppercase tracking-wider">Tracking & Vendor Info</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <Label className="text-xs font-black text-muted-foreground uppercase">Vendor / Company</Label>
                                        <div className="relative">
                                            <Input
                                                value={externalCompany}
                                                onChange={(e) => setExternalCompany(e.target.value)}
                                                placeholder="e.g. Official HP Service Center"
                                                className="h-14 bg-muted/40 border-border rounded-xl font-bold pl-12 focus-visible:border-amber-500/50"
                                            />
                                            <Settings className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-xs font-black text-muted-foreground uppercase">Tracking / Ref Number</Label>
                                        <div className="relative">
                                            <Input
                                                value={ticket.externalTrackingNumber || "Auto-generated on save"}
                                                disabled
                                                className="h-14 bg-muted/20 border-border/50 rounded-xl font-bold pl-12 text-muted-foreground/60 italic cursor-not-allowed"
                                            />
                                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground/40" />
                                        </div>
                                    </div>
                                </div>

                                {ticket.rejectionReason && (
                                    <div className="mt-6 p-4 bg-red-900/20 border border-red-900/40 rounded-xl">
                                        <p className="text-xs font-black text-red-500 uppercase tracking-wider mb-1">Rejection Reason</p>
                                        <p className="text-red-200 text-sm font-medium">"{ticket.rejectionReason}"</p>
                                    </div>
                                )}
                            </div>
                        )}                    </div>

                    { }
                    <div className="space-y-6">

                        { }
                        <div className="bg-card/50 backdrop-blur-md rounded-[2rem] border border-border p-6 space-y-6">
                            <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest border-b border-border pb-4">
                                Ticket Details
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Priority Level</label>
                                    <Select value={priority} onValueChange={(v) => setPriority(v as Priority)}>
                                        <SelectTrigger className="w-full h-12 bg-muted/40 border-border rounded-xl font-bold mt-1.5 focus:ring-border">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent className="bg-popover border-border text-foreground">
                                            {priorityOptions.map(p => (
                                                <SelectItem key={p.value} value={p.value} className="font-bold cursor-pointer focus:bg-muted">
                                                    <span className={cn("mr-2", p.color)}>●</span> {p.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div>
                                    <label className="text-[10px] font-bold text-muted-foreground uppercase">Est. Completion</label>
                                    <div className="relative mt-1.5">
                                        <Input
                                            value={estimatedRepairTime}
                                            onChange={(e) => setEstimatedRepairTime(e.target.value)}
                                            placeholder="e.g. 2 Days"
                                            className="h-12 bg-muted/40 border-border rounded-xl font-bold pl-10"
                                        />
                                        <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        { }
                        <div className="bg-card/50 backdrop-blur-md rounded-[2rem] border border-border p-6">
                            <h3 className="text-xs font-black text-muted-foreground uppercase tracking-widest border-b border-border pb-4 mb-4">
                                Smart Tags
                            </h3>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {tags.map(tag => (
                                    <Badge
                                        key={tag}
                                        variant="secondary"
                                        className="bg-muted text-muted-foreground hover:bg-red-600/10 hover:text-red-600 cursor-pointer pl-3 pr-2 py-1.5 rounded-lg transition-colors group"
                                        onClick={() => toggleTag(tag)}
                                    >
                                        #{tag}
                                        <X className="w-3 h-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </Badge>
                                ))}
                            </div>

                            <div className="relative">
                                <Input
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && addNewTag()}
                                    placeholder="Add new tag..."
                                    className="h-12 bg-muted/40 border-border rounded-xl pr-12 text-sm font-medium placeholder:text-muted-foreground/40"
                                />
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={addNewTag}
                                    className="absolute right-1 top-1 bottom-1 w-10 p-0 rounded-lg hover:bg-muted text-muted-foreground/60 hover:text-foreground"
                                >
                                    <Check className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>

                        { }
                        <div className="bg-card rounded-2xl border border-border p-6 shadow-sm">
                            <h3 className="mb-4 text-sm font-bold text-foreground">{t("ticketSummary")}</h3>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-muted to-background rounded-full flex items-center justify-center border border-border">
                                    <User className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <div>
                                    <h4 className="font-black text-foreground leading-tight">{ticket.studentName}</h4>
                                    <p className="text-xs font-bold text-muted-foreground/60">{ticket.studentId}</p>
                                </div>
                            </div>

                            <div className="space-y-3 text-sm font-medium">
                                <div className="flex items-center justify-between border-b border-border/50 pb-3">
                                    <span className="text-muted-foreground">{t("status")}</span>
                                    <TicketStatusBadge status={ticket.status} compact />
                                </div>
                                <div className="flex items-center justify-between border-b border-border/50 pb-3">
                                    <span className="text-muted-foreground">{t("priority")}</span>
                                    <TicketPriorityBadge priority={ticket.priority} compact />
                                </div>
                                <div className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground/60">{t("category")}</span>
                                    <span className="text-foreground/80 capitalize">{ticket.issueCategory}</span>
                                </div>
                                <div className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground/60">{t("date")}</span>
                                    <span className="text-foreground/80">{new Date(ticket.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground/60">{t("department")}</span>
                                    <span className="text-foreground/80">{ticket.department}</span>
                                </div>
                                <div className="flex justify-between border-b border-border/50 pb-2">
                                    <span className="text-muted-foreground/60">{t("year")}</span>
                                    <span className="text-foreground/80 capitalize">{ticket.year}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground/60">{t("device")}</span>
                                    <span className="text-foreground/80 text-right">{ticket.deviceType}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground/60">{t("hostName")}</span>
                                    <span className="text-foreground/80 text-right font-mono text-xs">{ticket.hostName || "N/A"}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    )
}
