"use client"

import type React from "react"
import { useState } from "react"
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
import { Plus, X, CheckCircle, ShieldAlert, Terminal, Wrench } from "lucide-react"
import type { CommonIssue } from "@/components/student/common-issues"
import { addCommonIssue } from "@/lib/common-issues-data"
import { cn } from "@/lib/utils"

interface AddCommonIssueModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: () => void
}

export default function AddCommonIssueModal({ isOpen, onClose, onAdd }: AddCommonIssueModalProps) {
  const [issue, setIssue] = useState("")
  const [category, setCategory] = useState<"hardware" | "software">("software")
  const [fixSteps, setFixSteps] = useState<string[]>([""])
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleAddStep = () => {
    setFixSteps([...fixSteps, ""])
  }

  const handleRemoveStep = (index: number) => {
    if (fixSteps.length > 1) {
      setFixSteps(fixSteps.filter((_, i) => i !== index))
    }
  }

  const handleStepChange = (index: number, value: string) => {
    const newSteps = [...fixSteps]
    newSteps[index] = value
    setFixSteps(newSteps)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!issue.trim()) return
    const validSteps = fixSteps.filter((step) => step.trim() !== "")
    if (validSteps.length === 0) return

    setLoading(true)
    try {
      addCommonIssue({
        issue: issue.trim(),
        category,
        fixSteps: validSteps,
      })
      setShowSuccess(true)
      setTimeout(() => {
        setShowSuccess(false)
        setIssue("")
        setCategory("software")
        setFixSteps([""])
        onAdd()
        onClose()
      }, 1500)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      setIssue("")
      setCategory("software")
      setFixSteps([""])
      setShowSuccess(false)
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl bg-[#09090b] border-2 border-zinc-800 rounded-[3rem] p-0 overflow-hidden shadow-2xl">
        {showSuccess && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <div className="w-24 h-24 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] animate-bounce">
              <CheckCircle className="w-12 h-12 text-white stroke-[4px]" />
            </div>
            <h2 className="text-3xl font-black text-white mt-8 tracking-tighter uppercase italic">Registry Updated</h2>
            <p className="text-zinc-500 font-bold uppercase tracking-widest mt-2">New protocol injected into the system</p>
          </div>
        )}

        <div className="flex flex-col h-[90vh]">
          {/* Header */}
          <div className="p-10 border-b border-zinc-800/50 bg-zinc-900/20">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-600/20">
                <Plus className="w-8 h-8 text-white" />
              </div>
              <div>
                <DialogTitle className="text-4xl font-black text-white tracking-tighter uppercase italic">Define Common Protocol</DialogTitle>
                <DialogDescription className="text-sm font-bold text-red-500 uppercase tracking-widest mt-1">Establishing Automated Support Signatures</DialogDescription>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar">
            {/* Sector 1: Signature Definition */}
            <div className="space-y-8">
              <HeaderSection icon={Terminal} title="Operational Signature" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Issue Identifier / Title</Label>
                  <Input
                    placeholder="e.g., SECTOR_WIFI_FAILURE..."
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                    className="h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus-visible:border-red-600 transition-all text-white outline-none"
                    required
                  />
                </div>
                <div className="space-y-3">
                  <Label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2">Sector Category</Label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as "hardware" | "software")}
                    className="w-full h-16 bg-zinc-900 border-2 border-zinc-800 rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus:border-red-600 transition-all text-white outline-none"
                    required
                  >
                    <option value="software">VIRTUAL_SOFTWARE</option>
                    <option value="hardware">PHYSICAL_HARDWARE</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Sector 2: Restoration Steps */}
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <HeaderSection icon={Wrench} title="Restoration Sequence" />
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleAddStep}
                  className="h-12 px-6 rounded-xl border-2 border-zinc-800 bg-zinc-900/50 font-black text-[10px] uppercase tracking-widest hover:bg-red-600 hover:border-red-600 hover:text-white transition-all gap-3"
                >
                  <Plus className="w-4 h-4" />
                  Inject Step
                </Button>
              </div>

              <div className="space-y-6">
                {fixSteps.map((step, index) => (
                  <div key={index} className="flex items-start gap-6 group/step animate-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                    <div className="w-14 h-14 bg-zinc-900 border-2 border-zinc-800 rounded-2xl flex items-center justify-center font-black text-lg text-red-500 italic shrink-0 group-hover/step:border-red-600/50 shadow-lg">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <Textarea
                        placeholder={`SEQUENCE_STEP_${index + 1}: Detailed instructions...`}
                        value={step}
                        onChange={(e) => handleStepChange(index, e.target.value)}
                        className="min-h-[100px] bg-zinc-900 border-2 border-zinc-800 rounded-3xl p-6 font-bold text-sm leading-relaxed focus-visible:border-red-600 transition-all text-zinc-300 placeholder:text-zinc-700"
                        rows={2}
                      />
                    </div>
                    {fixSteps.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => handleRemoveStep(index)}
                        className="w-14 h-14 bg-red-600/5 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl transition-all p-0 flex items-center justify-center shrink-0"
                      >
                        <X className="w-6 h-6" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </form>

          <DialogFooter className="p-10 border-t border-zinc-800/50 bg-zinc-900/20 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={loading}
              className="h-16 px-10 rounded-2xl border-2 border-zinc-800 bg-transparent font-black text-xs uppercase tracking-[0.3em] hover:bg-white hover:text-black hover:border-white transition-all"
            >
              Terminate
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={loading}
              className="h-16 px-16 rounded-2xl bg-red-600 text-white font-black text-xs uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(220,38,38,0.3)] hover:bg-red-500 hover:scale-[1.05] active:scale-95 transition-all gap-4"
            >
              {loading ? "Injecting..." : "Authorize Registry"}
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
