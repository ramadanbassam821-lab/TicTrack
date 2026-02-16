"use client"

import { useState, useEffect } from "react"
import { Plus, X, Terminal, Wrench, ShieldAlert, CheckCircle, Cpu, Monitor, Save, Trash2, Layers, Sparkles, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { getCommonIssues, addCommonIssue, deleteCommonIssueById, updateCommonIssueById } from "@/lib/common-issues-data"
import type { CommonIssue } from "@/components/student/common-issues"

export default function ProtocolCanvas({ onUpdate }: { onUpdate: () => void }) {
    const [issues, setIssues] = useState<CommonIssue[]>([])

    const loadIssues = async () => {
        const data = await getCommonIssues()
        setIssues(data)
    }

    useEffect(() => {
        loadIssues()
    }, [])

    const refresh = async () => {
        await loadIssues()
        onUpdate()
    }

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-red-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-red-600/20">
                        <Layers className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h2 className="text-4xl font-black tracking-tighter uppercase italic">Protocol Canvas</h2>
                        <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mt-1 italic">
                            Modular System Architecture / Real-time Logic Injection
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                <GhostCard onCreated={refresh} />
                {issues.map((issue) => (
                    <ProtocolCard key={issue.id} issue={issue} onUpdate={refresh} />
                ))}
            </div>
        </div>
    )
}

function GhostCard({ onCreated }: { onCreated: () => void }) {
    const [isExpanding, setIsExpanding] = useState(false)
    const [issue, setIssue] = useState("")
    const [steps, setSteps] = useState<string[]>([""])
    const [category, setCategory] = useState<"software" | "hardware">("software")

    const handleCreate = async () => {
        if (!issue.trim()) {
            setIsExpanding(false)
            return
        }

        const filteredSteps = steps.filter(s => s.trim() !== "")
        const finalSteps = filteredSteps.length > 0 ? filteredSteps : ["Enter resolution protocol step here..."]

        const newIssue: CommonIssue = {
            id: `issue-${Date.now()}`,
            issue: issue,
            category: category,
            fixSteps: finalSteps,
            createdAt: Date.now()
        }

        await addCommonIssue(newIssue)
        setIssue("")
        setSteps([""])
        setIsExpanding(false)
        onCreated()
    }

    const addStep = () => setSteps([...steps, ""])
    const updateStep = (idx: number, val: string) => {
        const newSteps = [...steps]
        newSteps[idx] = val
        setSteps(newSteps)
    }

    return (
        <div
            className={cn(
                "group relative border-2 border-dashed border-border/50 rounded-[2.5rem] transition-all duration-500 flex flex-col min-h-[450px] overflow-hidden",
                isExpanding ? "bg-background border-red-600/50 scale-[1.02] shadow-2xl" : "bg-muted/10 hover:bg-muted/20 hover:border-red-600/30 items-center justify-center"
            )}
        >
            {!isExpanding ? (
                <button
                    onClick={() => setIsExpanding(true)}
                    className="flex flex-col items-center gap-4 text-muted-foreground group-hover:text-red-500 transition-colors w-full h-full justify-center"
                >
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-current flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Plus className="w-8 h-8" />
                    </div>
                    <span className="font-black text-xs uppercase tracking-[0.3em]">Deploy New Protocol</span>
                </button>
            ) : (
                <div className="flex flex-col h-full animate-in zoom-in-95 duration-300">
                    <div className="p-8 border-b border-border/30 bg-background/50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Sparkles className="w-5 h-5 text-red-500 animate-pulse" />
                            <span className="text-[10px] font-black text-red-500 uppercase tracking-widest italic">New Logic Stream</span>
                        </div>
                        <button onClick={() => setIsExpanding(false)} className="text-muted-foreground hover:text-red-500">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="p-8 flex-1 space-y-6 overflow-y-auto no-scrollbar">
                        <input
                            autoFocus
                            placeholder="ENTER_TITLE..."
                            value={issue}
                            onChange={(e) => setIssue(e.target.value)}
                            className="bg-transparent border-none text-2xl font-black uppercase tracking-tighter outline-none text-foreground placeholder:text-muted-foreground/30 w-full"
                        />

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-2">
                                    <Terminal className="w-3 h-3" />
                                    Initial Sequence
                                </p>
                                <button onClick={addStep} className="text-red-500 hover:text-red-400 transition-colors">
                                    <Plus className="w-5 h-5" />
                                </button>
                            </div>

                            {steps.map((step, idx) => (
                                <div key={idx} className="flex gap-4">
                                    <div className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center text-[10px] font-black text-muted-foreground shrink-0 mt-0.5">
                                        {(idx + 1).toString().padStart(2, '0')}
                                    </div>
                                    <textarea
                                        placeholder="Enter Step..."
                                        value={step}
                                        onChange={(e) => updateStep(idx, e.target.value)}
                                        className="flex-1 bg-background/50 border-2 border-border rounded-xl p-3 text-xs font-bold tracking-tight outline-none focus:border-red-600/50 resize-none min-h-[60px]"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-6 border-t border-border/30 bg-muted/20 flex items-center justify-between mt-auto">
                        <div className="flex gap-2">
                            {["software", "hardware"].map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setCategory(cat as any)}
                                    className={cn(
                                        "h-6 px-3 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
                                        category === cat
                                            ? "bg-foreground text-background"
                                            : "bg-muted text-muted-foreground opacity-30 hover:opacity-100"
                                    )}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <Button
                            onClick={handleCreate}
                            className="h-10 px-6 rounded-xl bg-red-600 text-white font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-red-600/20 hover:bg-red-500"
                        >
                            Initialize Card
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}

function ProtocolCard({ issue, onUpdate }: { issue: CommonIssue, onUpdate: () => void }) {
    const [isEditing, setIsEditing] = useState(false)
    const [title, setTitle] = useState(issue.issue)
    const [category, setCategory] = useState(issue.category)
    const [steps, setSteps] = useState(issue.fixSteps)

    const handleStepChange = (index: number, val: string) => {
        const newSteps = [...steps]
        newSteps[index] = val
        setSteps(newSteps)
    }

    const addStep = () => setSteps([...steps, ""])
    const removeStep = (index: number) => setSteps(steps.filter((_, i) => i !== index))

    const handleSave = async () => {
        if (!issue.id) return
        await updateCommonIssueById(issue.id, {
            ...issue,
            issue: title,
            category: category,
            fixSteps: steps
        })
        setIsEditing(false)
        onUpdate()
    }

    const handleDelete = async () => {
        if (!issue.id) return
        if (confirm("Permanently purge this protocol from the registry?")) {
            await deleteCommonIssueById(issue.id)
            onUpdate()
        }
    }

    return (
        <div className={cn(
            "group bg-muted/20 border-2 rounded-[2.5rem] overflow-hidden transition-all duration-500 flex flex-col h-[450px]",
            isEditing ? "border-red-600 shadow-2xl shadow-red-600/10 -translate-y-2 ring-4 ring-red-600/5" : "border-border/50 hover:border-red-600/30"
        )}>
            {/* Header */}
            <div className="p-8 border-b border-border/30 bg-background/50 flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                    <div className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors shrink-0",
                        category === 'software' ? "bg-red-600/10 text-red-500" : "bg-muted text-foreground"
                    )}>
                        {category === 'software' ? <Monitor className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
                    </div>
                    <div className="flex flex-col flex-1">
                        <span className="text-[10px] font-black italic opacity-40 uppercase tracking-widest">{category}</span>
                        {isEditing ? (
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="bg-transparent border-none font-black text-xl uppercase tracking-tighter outline-none text-red-500 w-full"
                                autoFocus
                            />
                        ) : (
                            <h4 className="font-black text-xl uppercase tracking-tighter truncate leading-none">{title}</h4>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {isEditing && (
                        <button
                            onClick={handleDelete}
                            className="w-10 h-10 rounded-xl bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white transition-all flex items-center justify-center"
                        >
                            <Trash2 className="w-5 h-5" />
                        </button>
                    )}
                    <button
                        onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                        className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-black/5",
                            isEditing ? "bg-red-600 text-white" : "bg-muted text-muted-foreground hover:bg-red-600/10 hover:text-red-500"
                        )}
                    >
                        {isEditing ? <CheckCircle className="w-5 h-5" /> : <Wrench className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Steps Content */}
            <div className="p-8 flex-1 space-y-6 overflow-y-auto no-scrollbar">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] flex items-center gap-2">
                        <Terminal className="w-3 h-3" />
                        Restoration Sequence
                    </p>
                    {isEditing && (
                        <button onClick={addStep} className="text-red-500 hover:text-red-400 transition-colors">
                            <Plus className="w-5 h-5" />
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {steps.map((step, idx) => (
                        <div key={idx} className="flex gap-4 group/step">
                            <div className="w-8 h-8 rounded-lg bg-muted border border-border flex items-center justify-center text-[10px] font-black text-muted-foreground shrink-0 mt-0.5">
                                {(idx + 1).toString().padStart(2, '0')}
                            </div>
                            {isEditing ? (
                                <div className="flex-1 flex gap-2">
                                    <textarea
                                        value={step}
                                        onChange={(e) => handleStepChange(idx, e.target.value)}
                                        className="flex-1 bg-background/50 border-2 border-border rounded-xl p-3 text-xs font-bold tracking-tight outline-none focus:border-red-600/50 resize-none min-h-[60px]"
                                    />
                                    {steps.length > 1 && (
                                        <button onClick={() => removeStep(idx)} className="text-red-500 opacity-0 group-hover/step:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <p className="text-xs font-bold tracking-tight text-foreground/80 leading-relaxed">{step}</p>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer Meta */}
            <div className="p-6 border-t border-border/30 bg-muted/20 flex items-center justify-between">
                <div className="flex gap-2">
                    {["software", "hardware"].map(cat => (
                        <button
                            key={cat}
                            onClick={() => isEditing && setCategory(cat as any)}
                            className={cn(
                                "h-6 px-3 rounded-full text-[8px] font-black uppercase tracking-widest transition-all",
                                category === cat
                                    ? "bg-foreground text-background"
                                    : "bg-muted text-muted-foreground opacity-30 hover:opacity-100"
                            )}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="flex items-center gap-2 text-muted-foreground italic">
                    <span className="text-[9px] font-black uppercase tracking-tighter">Verified_Auth // 0xAF</span>
                    <ShieldAlert className="w-3 h-3" />
                </div>
            </div>
        </div>
    )
}
