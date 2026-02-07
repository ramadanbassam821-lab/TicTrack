"use client"

import type React from "react"
import { useState } from "react"
import type { Ticket, TicketStatus, Priority, Engineer } from "@/lib/types"
import { updateTicket } from "@/lib/ticket-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Upload,
  Check,
  CheckCircle,
  X,
  FileText,
  ShieldAlert,
  Settings,
  MessageSquare,
  Globe,
  UserPlus,
  Terminal
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useFireworksStore } from "@/lib/fireworks-store"

interface UpdateTicketModalProps {
  ticket: Ticket
  isOpen: boolean
  onClose: () => void
  onUpdate: (updatedTicket: Ticket) => void
}

const STATUSES: TicketStatus[] = ["open", "assigned", "in-progress", "waiting-external", "resolved", "closed"]
const PRIORITIES: Priority[] = ["low", "medium", "high", "critical"]
const ENGINEERS = [
  { id: "eng-khalid", name: "Eng Khalid" },
  { id: "eng-essam", name: "Eng Essam" },
]

export default function UpdateTicketModal({ ticket, isOpen, onClose, onUpdate }: UpdateTicketModalProps) {
  const [status, setStatus] = useState(ticket.status)
  const [priority, setPriority] = useState(ticket.priority || "medium")
  const [estimatedTime, setEstimatedTime] = useState(ticket.estimatedRepairTime || "")
  const [internalNotes, setInternalNotes] = useState(ticket.internalNotes || "")
  const [notes, setNotes] = useState(ticket.notes || "")
  const [isExternal, setIsExternal] = useState(ticket.isExternal)
  const [externalCompany, setExternalCompany] = useState(ticket.externalRepairCompany || "")
  const [trackingNumber, setTrackingNumber] = useState(ticket.externalTrackingNumber || "")
  const [assignedEngineer, setAssignedEngineer] = useState(ticket.assignedEngineer || "")
  const [reportFile, setReportFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)


  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      if (files[0].type === "text/csv" || files[0].name.endsWith(".csv")) {
        setReportFile(files[0])
      }
    }
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      let fileData = ticket.reportFile
      if (reportFile) {
        const text = await reportFile.text()
        fileData = {
          name: reportFile.name,
          data: text,
          uploadedAt: new Date(),
        }
      }

      const updated = updateTicket(ticket.id, {
        status,
        priority,
        estimatedRepairTime: estimatedTime,
        internalNotes,
        notes,
        isExternal,
        externalRepairCompany: isExternal ? externalCompany : undefined,
        externalTrackingNumber: isExternal ? trackingNumber : undefined,
        assignedEngineer: assignedEngineer as Engineer,
        reportFile: fileData,
      })

      if (updated) {
        if ((status === "closed" || status === "resolved") && ticket.status !== status) {
          useFireworksStore.getState().trigger(5000)
        }
        onUpdate(updated)
        onClose()
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-[#09090b] border-2 border-zinc-800 rounded-[3rem] p-0 overflow-hidden shadow-2xl">
        <div className="flex flex-col h-[90vh]">
          {/* Custom Header */}
          <div className="p-10 border-b border-zinc-800/50 bg-zinc-900/20">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/20">
                <Terminal className="w-8 h-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-4xl font-black text-white tracking-tighter uppercase italic">Initialize Ticket Update</DialogTitle>
                <DialogDescription className="text-sm font-bold text-red-500 uppercase tracking-widest mt-1">Modifying Dispatch Stream: {ticket.id}</DialogDescription>
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">
            {/* Sector 1: Core Logistics */}
            <div className="space-y-6">
              <HeaderSection icon={ShieldAlert} title="Status & Priority Control" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Operational Status</Label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as TicketStatus)}
                    className="w-full h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus:border-red-600 transition-all text-white outline-none"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{s.replace("-", " ")}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Response Level</Label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as Priority)}
                    className="w-full h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus:border-red-600 transition-all text-white outline-none"
                  >
                    {PRIORITIES.map((p) => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Assigned Unit</Label>
                  <select
                    value={assignedEngineer}
                    onChange={(e) => setAssignedEngineer(e.target.value)}
                    className="w-full h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus:border-red-600 transition-all text-white outline-none"
                  >
                    <option value="">UNASSIGNED</option>
                    {ENGINEERS.map((eng) => (
                      <option key={eng.id} value={eng.id}>{eng.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Sector 2: Restoration Metrics */}
            <div className="space-y-6">
              <HeaderSection icon={Settings} title="Restoration Logistics" />
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Estimated Restoration Timeframe</Label>
                <Input
                  placeholder="e.g., 2H REPAIR, NEXT_DAY_PICKUP..."
                  value={estimatedTime}
                  onChange={(e) => setEstimatedTime(e.target.value)}
                  className="h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-[0.2em] focus-visible:border-red-600 transition-all text-white placeholder:text-zinc-700"
                />
              </div>
            </div>

            {/* Sector 3: Communication Hub */}
            <div className="space-y-6">
              <HeaderSection icon={MessageSquare} title="Incident Reporting" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Transmissions for Student</Label>
                  <Textarea
                    placeholder="Public update for terminal access..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="min-h-[150px] bg-zinc-900 border-2 border-zinc-800 rounded-3xl p-6 font-bold text-sm leading-relaxed focus-visible:border-red-600 transition-all text-zinc-300 placeholder:text-zinc-700"
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Internal Malfunction Logs</Label>
                  <Textarea
                    placeholder="Sensitive IT diagnosis data..."
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="min-h-[150px] bg-zinc-900 border-2 border-zinc-800 rounded-3xl p-6 font-bold text-sm leading-relaxed focus-visible:border-red-600 transition-all text-zinc-300 placeholder:text-zinc-700"
                  />
                </div>
              </div>
            </div>

            {/* Sector 4: Data Extraction Upload */}
            <div className="space-y-6">
              <HeaderSection icon={Upload} title="Data Extraction Logs (CSV Only)" />
              <div
                className={cn(
                  "relative border-4 border-dashed rounded-[2.5rem] p-12 transition-all duration-300 group flex flex-col items-center justify-center gap-6",
                  dragActive ? "border-red-600 bg-red-600/5" : "border-zinc-800 hover:border-red-600/30 bg-zinc-900/20"
                )}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); }}
                onDrop={handleDrop}
              >
                <input
                  id="report-file-modal"
                  type="file"
                  accept=".csv"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setReportFile(file);
                  }}
                  className="hidden"
                />
                {reportFile || ticket.reportFile ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="w-20 h-20 bg-red-600 rounded-3xl flex items-center justify-center shadow-xl shadow-red-600/20">
                      <FileText className="w-10 h-10 text-white" />
                    </div>
                    <div className="text-center">
                      <p className="text-xl font-black text-white italic truncate max-w-sm">
                        {reportFile ? reportFile.name : ticket.reportFile?.name}
                      </p>
                      <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mt-1">Ready for Stream Sync</p>
                    </div>
                    <Button
                      variant="ghost"
                      onClick={() => setReportFile(null)}
                      className="text-zinc-500 hover:text-red-500 uppercase text-[10px] font-black tracking-widest"
                    >
                      [ DETACH_FILE ]
                    </Button>
                  </div>
                ) : (
                  <label htmlFor="report-file-modal" className="cursor-pointer flex flex-col items-center gap-4 text-center">
                    <div className="w-20 h-20 bg-zinc-800 rounded-3xl flex items-center justify-center group-hover:bg-red-600 transition-all group-hover:scale-110 shadow-xl group-hover:shadow-red-600/20">
                      <Upload className="w-10 h-10 text-zinc-500 group-hover:text-white" />
                    </div>
                    <div>
                      <p className="text-2xl font-black text-white italic uppercase tracking-tighter">Initiate Data Payload</p>
                      <p className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] mt-2">Drag signature file here or browse console</p>
                    </div>
                  </label>
                )}
              </div>
            </div>

            {/* Sector 5: External Operations */}
            <div className="space-y-6">
              <HeaderSection icon={Globe} title="External Outsource Control" />
              <div className="bg-zinc-900 border-2 border-zinc-800 rounded-[2.5rem] p-8 space-y-8">
                <div className="flex items-center gap-6">
                  <div
                    onClick={() => setIsExternal(!isExternal)}
                    className={cn(
                      "w-12 h-12 rounded-xl border-2 flex items-center justify-center cursor-pointer transition-all",
                      isExternal ? "bg-red-600 border-red-600" : "bg-transparent border-zinc-700"
                    )}
                  >
                    {isExternal && <Check className="w-6 h-6 text-white stroke-[4px]" />}
                  </div>
                  <div>
                    <p className="text-lg font-black text-white uppercase italic">Active External Redirect</p>
                    <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Route dispatch to external verification labs</p>
                  </div>
                </div>

                {isExternal && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-left-4 duration-300">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Partner Agency</Label>
                      <Input
                        placeholder="REPAIR_CENTER_X..."
                        value={externalCompany}
                        onChange={(e) => setExternalCompany(e.target.value)}
                        className="h-16 bg-black border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-[0.1em] focus-visible:border-red-600 transition-all text-white"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em]">Tracking Signature</Label>
                      <Input
                        placeholder="TRACKING_ID_HASH..."
                        value={trackingNumber}
                        onChange={(e) => setTrackingNumber(e.target.value)}
                        className="h-16 bg-black border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-[0.1em] focus-visible:border-red-600 transition-all text-white"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <DialogFooter className="p-10 border-t border-zinc-800/50 bg-zinc-900/20 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={onClose}
              className="h-16 px-10 rounded-2xl border-2 border-zinc-800 bg-transparent font-black text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-white transition-all"
            >
              Terminate
            </Button>
            <Button
              onClick={handleSave}
              disabled={loading}
              className="h-16 px-16 rounded-2xl bg-red-600 text-white font-black text-xs uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:bg-red-500 hover:scale-[1.05] active:scale-95 transition-all gap-4"
            >
              {loading ? "Transmitting..." : "Authorize Sync"}
              <ShieldAlert className="w-5 h-5" />
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  )
}

function HeaderSection({ icon: Icon, title }: { icon: any, title: string }) {
  return (
    <div className="flex items-center gap-4 text-white">
      <div className="p-2.5 bg-red-600/10 rounded-xl border border-red-600/20">
        <Icon className="w-5 h-5 text-red-500" />
      </div>
      <h3 className="text-xl font-black uppercase italic tracking-tighter">{title}</h3>
    </div>
  )
}
