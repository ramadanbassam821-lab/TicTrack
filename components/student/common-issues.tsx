import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { AlertCircle, ChevronRight, HelpCircle, Lightbulb, Zap, Search, Monitor, Cpu, Code, ShieldCheck, Wrench } from "lucide-react"
import { getCommonIssues } from "@/lib/common-issues-data"
import { cn } from "@/lib/utils"

export interface CommonIssue {
  id?: string
  issue: string
  fixSteps: string[]
  category: "hardware" | "software"
  createdAt?: number
}

export function CommonIssueCard({ issue, index }: { issue: CommonIssue; index: number }) {
  return (
    <Card className="group overflow-hidden border-2 border-border/50 hover:border-primary/50 transition-all duration-300 rounded-3xl bg-card/50 backdrop-blur-sm">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row">
          { }
          <div className="md:w-20 bg-zinc-900 flex items-center justify-center p-6 md:p-0">
            <div className="relative">
              <div className="text-2xl font-black text-white/20 group-hover:text-primary transition-colors duration-500">
                {String(index + 1).padStart(2, '0')}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                {issue.category === 'hardware' ? <Cpu className="w-6 h-6 text-white/10 group-hover:text-white transition-all scale-150 rotate-12 opacity-0 group-hover:opacity-100" /> : <Code className="w-6 h-6 text-white/10 group-hover:text-white transition-all scale-150 -rotate-12 opacity-0 group-hover:opacity-100" />}
              </div>
            </div>
          </div>

          <div className="flex-1 p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <Badge variant={issue.category === 'hardware' ? 'destructive' : 'default'} className="uppercase font-black text-[9px] tracking-widest px-3 py-0.5 rounded-full">
                    {issue.category === 'hardware' ? 'Hardware' : 'Software'}
                  </Badge>
                  {index === 0 && (
                    <div className="flex items-center gap-1 text-primary">
                      <Zap className="w-3 h-3 fill-current" />
                      <span className="text-[9px] font-black uppercase tracking-widest">Priority Fix</span>
                    </div>
                  )}
                </div>
                <h3 className="text-2xl font-black text-foreground tracking-tighter uppercase group-hover:text-primary transition-colors">
                  {issue.issue}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                  <Lightbulb className="w-3 h-3 text-primary" />
                  Resolution Protocol
                </p>
                <div className="space-y-4">
                  {issue.fixSteps.map((step, sIdx) => (
                    <div key={sIdx} className="flex gap-4 group/step">
                      <div className="text-[10px] font-black text-primary/40 mt-1">{sIdx + 1}.</div>
                      <p className="text-sm font-bold text-zinc-600 dark:text-zinc-400 leading-snug group-hover/step:text-foreground transition-colors">
                        {step}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-end justify-end">
                <div className="bg-primary/5 p-6 rounded-2xl border-2 border-primary/10 group-hover:bg-primary/10 transition-colors hidden md:block max-w-[200px]">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-3 h-3" /> Pro Tip
                  </p>
                  <p className="text-[10px] font-bold text-muted-foreground leading-tight italic">
                    If this doesn't resolve the issue, please file a ticket for technician intervention.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default function CommonIssues() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [issues, setIssues] = useState<CommonIssue[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadIssues = async () => {
      const data = await getCommonIssues()
      setIssues(data)
      setIsLoading(false)
    }
    loadIssues()
  }, [])

  const filteredIssues = useMemo(() => {
    return issues.filter(issue => {
      const matchesSearch = issue.issue.toLowerCase().includes(searchQuery.toLowerCase()) ||
        issue.fixSteps.some(step => step.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = activeCategory === "all" || issue.category === activeCategory
      return matchesSearch && matchesCategory
    })
  }, [issues, searchQuery, activeCategory])

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-primary rounded-2xl shadow-lg shadow-primary/20">
              <Wrench className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-4xl font-black text-foreground tracking-tighter uppercase">Knowledge Base</h2>
          </div>
          <p className="text-lg text-muted-foreground font-bold leading-relaxed">
            Search our technician-curated database for instant self-service resolutions.
            <span className="text-primary italic"> Faster than filing a ticket.</span>
          </p>
        </div>

        <div className="w-full md:w-80 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search for fixes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-14 pl-12 pr-4 bg-card border-2 border-border/50 focus:border-primary/30 rounded-2xl font-bold text-sm outline-none transition-all shadow-lg"
          />
        </div>
      </div>

      <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="space-y-8">
        <TabsList className="bg-muted/50 p-1.5 rounded-2xl h-16 border-2 border-border/20">
          <TabsTrigger value="all" className="rounded-xl px-10 font-black uppercase text-xs tracking-widest data-[state=active]:bg-zinc-900 data-[state=active]:text-white transition-all h-full">
            All Protocols
          </TabsTrigger>
          <TabsTrigger value="hardware" className="rounded-xl px-10 font-black uppercase text-xs tracking-widest data-[state=active]:bg-zinc-900 data-[state=active]:text-white transition-all h-full">
            Hardware Fixes
          </TabsTrigger>
          <TabsTrigger value="software" className="rounded-xl px-10 font-black uppercase text-xs tracking-widest data-[state=active]:bg-zinc-900 data-[state=active]:text-white transition-all h-full">
            Software Fixes
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 gap-6">
          {filteredIssues.length > 0 ? (
            filteredIssues.map((issue, idx) => (
              <CommonIssueCard key={issue.id || issue.issue} issue={issue} index={idx} />
            ))
          ) : (
            <div className="text-center py-24 bg-muted/20 border-4 border-dashed rounded-[3rem] border-border/50">
              <div className="w-20 h-20 bg-card rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl border-2 border-border/50 text-muted-foreground">
                <AlertCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black tracking-tight text-foreground uppercase">Discovery Failed</h3>
              <p className="text-muted-foreground font-bold mt-2">No matching resolution protocols found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </Tabs>
    </div>
  )
}
