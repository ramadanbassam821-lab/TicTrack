"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, RotateCcw, ShieldAlert, LayoutGrid, ListFilter, Layers, CalendarIcon, Tag as TagIcon, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import type { DateRange } from "react-day-picker"

interface ITFilterPanelProps {
    searchQuery: string
    onSearchChange: (query: string) => void
    priorityFilter: string
    onPriorityFilterChange: (value: string) => void
    categoryFilter: string
    onCategoryFilterChange: (value: string) => void
    gradeFilter: string
    onGradeFilterChange: (value: string) => void
    tagFilter: string
    onTagFilterChange: (value: string) => void
    dateRange: { from: Date | undefined; to: Date | undefined }
    onDateRangeChange: (range: { from: Date | undefined; to: Date | undefined }) => void
    onReset: () => void
    groupBy: string
    onGroupByChange: (val: string) => void
    sortOrder: string
    onSortOrderChange: (val: string) => void
}

export default function ITFilterPanel({
    searchQuery,
    onSearchChange,
    priorityFilter,
    onPriorityFilterChange,
    categoryFilter,
    onCategoryFilterChange,
    gradeFilter,
    onGradeFilterChange,
    tagFilter,
    onTagFilterChange,
    dateRange,
    onDateRangeChange,
    onReset,
    groupBy,
    onGroupByChange,
    sortOrder,
    onSortOrderChange
}: ITFilterPanelProps) {
    const [availableTags, setAvailableTags] = useState<string[]>([])

    useEffect(() => {
        // Fetch tags from backend API
        const fetchTags = async () => {
            try {
                const response = await fetch('http://localhost:5286/api/tickets/tags')
                if (response.ok) {
                    const tags = await response.json()
                    setAvailableTags(tags)
                }
            } catch (error) {
                console.error('Failed to fetch tags:', error)
                setAvailableTags([])
            }
        }
        fetchTags()
    }, [])

    return (
        <div className="relative mb-12 group">
            {/* Background Glow Effect (Red for IT) */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-600/20 via-red-900/5 to-red-600/20 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />

            {/* Main Console Container */}
            <div className="relative bg-card/40 backdrop-blur-3xl border border-border/50 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden text-foreground">
                <div className="space-y-8">
                    {/* Header Command Bar */}
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="relative flex-1 w-full group/search">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <Search className="w-6 h-6 text-red-600 animate-pulse" />
                            </div>
                            <Input
                                placeholder="ACCESS GLOBAL LOGS / EXECUTE SIGNAL SEARCH..."
                                value={searchQuery}
                                onChange={(e) => onSearchChange(e.target.value)}
                                className="h-16 pl-16 pr-8 bg-muted/60 border-2 border-transparent focus:border-red-600/50 rounded-2xl font-black text-sm uppercase tracking-widest transition-all placeholder:text-muted-foreground/50 shadow-inner text-foreground"
                            />
                        </div>

                        <Button
                            variant="outline"
                            onClick={onReset}
                            className="h-16 px-10 rounded-2xl border-2 border-red-600/20 bg-red-600/10 hover:bg-red-600 hover:text-white font-black text-xs uppercase tracking-[0.2em] transition-all gap-3 shrink-0"
                        >
                            <RotateCcw className="w-5 h-5" />
                            Purge Directives
                        </Button>
                    </div>

                    {/* Filter Console Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
                        {/* Priority Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <ShieldAlert className="w-3 h-3 text-red-600" /> Priority
                            </label>
                            <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="ALL LEVELS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all" className="font-bold text-muted-foreground focus:text-foreground">ALL LEVELS</SelectItem>
                                    <SelectItem value="critical" className="text-red-500 font-bold focus:text-red-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                                            CRITICAL
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="high" className="text-orange-500 font-bold focus:text-orange-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-orange-500" />
                                            HIGH
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="medium" className="text-amber-500 font-bold focus:text-amber-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-amber-500" />
                                            MEDIUM
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="low" className="text-emerald-500 font-bold focus:text-emerald-400">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                            LOW
                                        </div>
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Category Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <Layers className="w-3 h-3 text-red-600" /> Sector
                            </label>
                            <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="ALL SECTORS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all" className="text-muted-foreground focus:text-foreground font-bold">ALL SECTORS</SelectItem>
                                    <SelectItem value="Software" className="text-muted-foreground focus:text-foreground">SOFTWARE</SelectItem>
                                    <SelectItem value="Hardware" className="text-muted-foreground focus:text-foreground">HARDWARE</SelectItem>
                                    <SelectItem value="Network" className="text-muted-foreground focus:text-foreground">NETWORK</SelectItem>
                                    <SelectItem value="Other" className="text-muted-foreground focus:text-foreground">OTHER</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Grade Segment */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <Terminal className="w-3 h-3 text-red-600" /> Grade
                            </label>
                            <Select value={gradeFilter} onValueChange={onGradeFilterChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="ALL GRADES" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all" className="text-muted-foreground focus:text-foreground font-bold">ALL GRADES</SelectItem>
                                    <SelectItem value="Junior" className="text-muted-foreground focus:text-foreground">JUNIOR</SelectItem>
                                    <SelectItem value="Wheeler" className="text-muted-foreground focus:text-foreground">WHEELER</SelectItem>
                                    <SelectItem value="Senior" className="text-muted-foreground focus:text-foreground">SENIOR</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Tag Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <TagIcon className="w-3 h-3 text-red-600" /> Tags
                            </label>
                            <Select value={tagFilter} onValueChange={onTagFilterChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="ALL TAGS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all" className="text-muted-foreground focus:text-foreground font-bold">ALL TAGS</SelectItem>
                                    {availableTags.map(tag => (
                                        <SelectItem key={tag} value={tag.toLowerCase()} className="text-muted-foreground focus:text-foreground">{tag.toUpperCase()}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>



                        {/* Sort Order Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <ListFilter className="w-3 h-3 text-red-600" /> Sort Order
                            </label>
                            <Select value={sortOrder} onValueChange={onSortOrderChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="NEWEST FIRST" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="newest" className="text-muted-foreground focus:text-foreground font-bold">NEWEST FIRST</SelectItem>
                                    <SelectItem value="oldest" className="text-muted-foreground focus:text-foreground font-bold">OLDEST FIRST</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Grouping Mode */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <LayoutGrid className="w-3 h-3 text-red-600" /> Grouping
                            </label>
                            <Select value={groupBy} onValueChange={onGroupByChange}>
                                <SelectTrigger className="h-14 bg-muted/30 border border-border/50 hover:bg-muted/50 transition-all rounded-xl font-bold text-xs uppercase text-foreground">
                                    <SelectValue placeholder="NONE" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="none" className="text-muted-foreground focus:text-foreground font-bold">NONE</SelectItem>
                                    <SelectItem value="status" className="text-muted-foreground focus:text-foreground uppercase">STATUS</SelectItem>
                                    <SelectItem value="priority" className="text-muted-foreground focus:text-foreground uppercase">THREAT</SelectItem>
                                    <SelectItem value="grade" className="text-muted-foreground focus:text-foreground uppercase">GRADE</SelectItem>
                                    <SelectItem value="time_horizon" className="text-muted-foreground focus:text-foreground uppercase">TIME HORIZON</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Date Range Picker */}
                        <div className="space-y-2 xl:col-span-2">
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest px-2 flex items-center gap-2">
                                <CalendarIcon className="w-3 h-3 text-red-600" /> Time Horizon
                            </label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "h-14 w-full justify-start text-left font-bold text-xs uppercase rounded-xl bg-red-600/10 border border-red-600/20 hover:bg-red-600 hover:text-white transition-all text-foreground",
                                            !dateRange.from && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateRange.from ? (
                                            dateRange.to ? (
                                                <span className="truncate">
                                                    {format(dateRange.from, "dd MMM")} - {format(dateRange.to, "dd MMM")}
                                                </span>
                                            ) : (
                                                format(dateRange.from, "dd MMM")
                                            )
                                        ) : (
                                            <span>SELECT RANGE</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0 rounded-2xl border-2 border-border bg-popover shadow-2xl backdrop-blur-2xl" align="end">
                                    <CalendarComponent
                                        mode="range"
                                        selected={{ from: dateRange.from, to: dateRange.to }}
                                        onSelect={(range: any) => onDateRangeChange(range || { from: undefined, to: undefined })}
                                        initialFocus
                                        className="rounded-2xl bg-popover text-foreground"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    {/* Status Footer */}
                    <div className="pt-4 border-t border-border/50 flex items-center justify-between font-mono">
                        <div className="flex items-center gap-4 text-[10px] font-black">
                            <div className="flex items-center gap-2 text-red-500">
                                <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                                LIVE OPS DATA
                            </div>
                            <span className="text-muted-foreground/30">|</span>
                            <span className="text-muted-foreground tracking-widest uppercase">
                                BUFFER: ACTIVE NODES SYNCED
                            </span>
                        </div>
                    </div>
                </div>
            </div >
        </div >
    )
}
