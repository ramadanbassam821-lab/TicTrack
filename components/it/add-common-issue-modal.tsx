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
import { Plus, X, CheckCircle, ShieldAlert, Terminal, Wrench, Zap, Monitor, Cpu } from "lucide-react"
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
      <DialogContent className="max-w-4xl bg-background border-2 border-border rounded-[3rem] p-0 overflow-hidden shadow-2xl flex flex-col h-[85vh]">
        {showSuccess && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center animate-in fade-in duration-300 px-6 text-center">
            <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.5)] animate-bounce mb-8">
              <CheckCircle className="w-12 h-12 text-white stroke-[4px]" />
            </div>
            <h2 className="text-4xl font-black text-white mt-4 tracking-tighter uppercase italic">PROTOCOL ENCODED</h2>
            <p className="text-blue-400 font-black uppercase tracking-[0.3em] mt-2 text-xs">System Registry Updated Successfully</p>
          </div>
        )}

        {/* Premium Header */}
        <div className="p-10 border-b border-border/50 bg-blue-600/5 relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div>
              <DialogTitle className="text-4xl font-black text-foreground tracking-tighter uppercase italic">Define Common Protocol</DialogTitle>
              <DialogDescription className="text-sm font-bold text-blue-500 uppercase tracking-widest mt-1">Establishing Automated Support Signatures</DialogDescription>
            </div>
          </div>
        </div>

        {/* Enhanced Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar relative">
          <div className="space-y-10 group">
            <HeaderSection icon={Terminal} title="Operational Signature" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] px-2 italic">Protocol Identifier / Title</Label>
                <Input
                  placeholder="e.g., WIFI_SIGNAL_RESTORATION..."
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                  className="h-16 bg-muted border-2 border-border rounded-2xl px-6 font-black text-sm uppercase tracking-widest focus-visible:ring-0 focus-visible:border-blue-600 transition-all text-foreground outline-none shadow-inner"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] px-2 italic">Sector Category</Label>
                <div className="flex gap-4">
                  {["software", "hardware"].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat as any)}
                      className={cn(
                        "flex-1 h-16 rounded-2xl font-black text-xs uppercase tracking-widest border-2 transition-all flex items-center justify-center gap-3",
                        category === cat
                          ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20"
                          : "bg-muted border-border text-muted-foreground hover:border-blue-500/30"
                      )}
                    >
                      {cat === 'software' ? <Monitor className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                      {cat === 'software' ? "Virtual" : "Physical"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="flex items-center justify-between">
              <HeaderSection icon={Wrench} title="Restoration Sequence" />
              <Button
                type="button"
                variant="outline"
                onClick={handleAddStep}
                className="h-12 px-6 rounded-xl border-2 border-border bg-muted font-black text-[10px] uppercase tracking-widest hover:bg-blue-600 hover:border-blue-600 hover:text-white transition-all gap-3"
              >
                <Plus className="w-4 h-4" />
                Inject Sequence Step
              </Button>
            </div>

            <div className="space-y-6">
              {fixSteps.map((step, index) => (
                <div key={index} className="flex items-start gap-6 group/step animate-in slide-in-from-left-4 duration-300" style={{ animationDelay: `${index * 50}ms` }}>
                  <div className="w-14 h-14 bg-muted border-2 border-border rounded-2xl flex items-center justify-center font-black text-xl text-blue-500 italic shrink-0 group-hover/step:border-blue-600/50 transition-all shadow-inner">
                    {String(index + 1).padStart(2, '0')}
                  </div>
                  <div className="flex-1 space-y-2">
                    <Textarea
                      placeholder={`RESTORATION_STEP_${index + 1}_PARAMETERS...`}
                      value={step}
                      onChange={(e) => handleStepChange(index, e.target.value)}
                      className="min-h-[100px] bg-muted border-2 border-border rounded-3xl p-6 font-bold text-sm tracking-tight focus-visible:ring-0 focus-visible:border-blue-600 transition-all text-foreground placeholder:text-muted-foreground/40 shadow-inner resize-none"
                    />
                  </div>
                  {fixSteps.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => handleRemoveStep(index)}
                      className="w-14 h-14 bg-red-600/10 text-red-600 hover:bg-red-600 hover:text-white rounded-2xl transition-all p-0 flex items-center justify-center shrink-0 border-2 border-transparent hover:border-red-600/20"
                    >
                      <X className="w-6 h-6" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </form>

        {/* Action Footer */}
        <DialogFooter className="p-10 border-t border-border/50 bg-muted/20 flex items-center justify-between shrink-0">
          <Button
            variant="ghost"
            onClick={handleClose}
            disabled={loading}
            className="h-16 px-12 rounded-2xl font-black text-xs uppercase tracking-[0.3em] hover:text-blue-500 transition-all"
          >
            Abort Protocol
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading || !issue.trim()}
            className="h-16 px-16 rounded-2xl bg-blue-600 text-white font-black text-xs uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(37,99,235,0.3)] hover:bg-blue-500 hover:scale-[1.05] active:scale-95 transition-all gap-4 border-b-4 border-blue-800"
          >
            {loading ? "Encoding..." : "Authorize Registry Injection"}
            <ShieldAlert className="w-5 h-5" />
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function HeaderSection({ icon: Icon, title }: { icon: any, title: string }) {
  return (
    <div className="flex items-center gap-4 text-foreground">
      <div className="p-2.5 bg-red-600/10 rounded-xl border border-red-600/20">
        <Icon className="w-5 h-5 text-red-500" />
      </div>
      <h3 className="text-xl font-black uppercase italic tracking-tighter">{title}</h3>
    </div>
  )
}
