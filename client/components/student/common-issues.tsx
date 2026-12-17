import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { AlertCircle, ChevronRight, HelpCircle, Lightbulb, Zap, Search, Monitor, Cpu, Code, ShieldCheck, Wrench } from "lucide-react"
import { getCommonIssues } from "@/lib/api/common-issues"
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
  const [loadError, setLoadError] = useState("")

  useEffect(() => {
    const loadIssues = async () => {
      try {
        const data = await getCommonIssues()
        setIssues(data)
        setLoadError("")
      } catch {
        setLoadError("We couldn't load the troubleshooting guides. Please try again.")
      } finally {
        setIsLoading(false)
      }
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2 max-w-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary rounded-xl">
              <Wrench className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">Common issues</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed sm:text-base">
            Search for a quick fix before submitting a support ticket.
          </p>
        </div>

        <div className="w-full md:w-80 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder="Search for fixes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search common issues"
            className="w-full h-12 pl-12 pr-4 bg-card border border-border focus:border-primary rounded-xl text-sm outline-none transition-all focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {loadError && (
        <div role="alert" className="flex flex-col gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="text-destructive">{loadError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded-lg border border-border bg-background px-3 py-2 font-medium"
          >
            Try again
          </button>
        </div>
      )}

      <Tabs defaultValue="all" value={activeCategory} onValueChange={setActiveCategory} className="space-y-5">
        <TabsList className="h-auto w-full flex-wrap justify-start rounded-xl border border-border bg-muted/50 p-1 sm:w-auto">
          <TabsTrigger value="all" className="flex-1 rounded-lg px-3 sm:flex-none">
            All
          </TabsTrigger>
          <TabsTrigger value="hardware" className="flex-1 rounded-lg px-3 sm:flex-none">
            Hardware
          </TabsTrigger>
          <TabsTrigger value="software" className="flex-1 rounded-lg px-3 sm:flex-none">
            Software
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 gap-6">
          {isLoading ? (
            <div className="space-y-4" aria-label="Loading common issues">
              {[1, 2, 3].map((item) => (
                <div key={item} className="h-32 animate-pulse rounded-2xl border border-border bg-muted/40" />
              ))}
            </div>
          ) : filteredIssues.length > 0 ? (
            filteredIssues.map((issue, idx) => (
              <CommonIssueCard key={issue.id || issue.issue} issue={issue} index={idx} />
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-muted/20 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground">No matching fixes</h3>
              <p className="mt-2 px-4 text-sm text-muted-foreground">
                Try a different search or category.
              </p>
              <button
                type="button"
                onClick={() => { setSearchQuery(""); setActiveCategory("all") }}
                className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </Tabs>
    </div>
  )
}
