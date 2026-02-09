"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, RotateCcw, ShieldAlert, LayoutGrid, ListFilter, Layers, CalendarIcon, Tag } from "lucide-react"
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
import { Card, CardContent } from "@/components/ui/card"

interface StudentFilterPanelProps {
    searchId: string
    onSearchIdChange: (val: string) => void
    priorityFilter: string
    onPriorityFilterChange: (val: string) => void
    categoryFilter: string
    onCategoryFilterChange: (val: string) => void
    statusFilter: string
    onStatusFilterChange: (val: string) => void
    tagFilter: string
    onTagFilterChange: (val: string) => void
    dateRange: { from: Date | undefined; to: Date | undefined }
    onDateRangeChange: (range: { from: Date | undefined; to: Date | undefined }) => void
    allTags: string[]
    onReset: () => void
    filteredCount: number
    totalCount: number
    groupBy: string
    onGroupByChange: (val: string) => void
    sortOrder: string
    onSortOrderChange: (val: string) => void
}

export default function StudentFilterPanel({
    searchId,
    onSearchIdChange,
    priorityFilter,
    onPriorityFilterChange,
    categoryFilter,
    onCategoryFilterChange,
    statusFilter,
    onStatusFilterChange,
    tagFilter,
    onTagFilterChange,
    dateRange,
    onDateRangeChange,
    allTags,
    onReset,
    filteredCount,
    totalCount,
    groupBy,
    onGroupByChange,
    sortOrder,
    onSortOrderChange
}: StudentFilterPanelProps) {
    return (
        <div className="relative mb-12 group">
            {/* Background Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 via-primary/5 to-primary/20 rounded-[2.5rem] blur-2xl opacity-50 group-hover:opacity-100 transition duration-1000" />

            {/* Main Console Container */}
            <div className="relative bg-white/40 dark:bg-zinc-900/40 backdrop-blur-3xl border border-white/20 dark:border-white/5 rounded-[2.5rem] p-8 shadow-2xl overflow-hidden">
                <div className="space-y-8">
                    {/* Header Command Bar */}
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <div className="relative flex-1 w-full group/search">
                            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                                <Search className="w-6 h-6 text-primary animate-pulse" />
                            </div>
                            <Input
                                placeholder="EXECUTE SYSTEM SEARCH / ID OR DESCRIPTION..."
                                value={searchId}
                                onChange={(e) => onSearchIdChange(e.target.value)}
                                className="h-16 pl-16 pr-8 bg-white/50 dark:bg-black/50 border-2 border-transparent focus:border-primary/50 rounded-2xl font-black text-sm uppercase tracking-widest transition-all placeholder:text-muted-foreground/50 shadow-inner"
                            />
                        </div>

                        <Button
                            variant="outline"
                            onClick={onReset}
                            className="h-16 px-10 rounded-2xl border-2 border-primary/20 bg-primary/10 hover:bg-primary hover:text-white font-black text-xs uppercase tracking-[0.2em] transition-all gap-3 shrink-0"
                        >
                            <RotateCcw className="w-5 h-5" />
                            System Reset
                        </Button>
                    </div>

                    {/* Filter Console Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                        {/* Priority Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <ShieldAlert className="w-3 h-3 text-primary" /> Priority
                            </label>
                            <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="ALL LEVELS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all" className="font-bold">ALL LEVELS</SelectItem>
                                    <SelectItem value="critical" className="text-red-600 font-bold focus:text-red-700">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse" />
                                            CRITICAL
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="high" className="text-orange-500 font-bold focus:text-orange-600">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-orange-500" />
                                            HIGH
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="medium" className="text-amber-500 font-bold focus:text-amber-600">
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-amber-500" />
                                            MEDIUM
                                        </div>
                                    </SelectItem>
                                    <SelectItem value="low" className="text-emerald-500 font-bold focus:text-emerald-600">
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
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <Layers className="w-3 h-3 text-primary" /> Category
                            </label>
                            <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="ALL SECTORS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all">ALL SECTORS</SelectItem>
                                    <SelectItem value="Software">SOFTWARE</SelectItem>
                                    <SelectItem value="Hardware">HARDWARE</SelectItem>
                                    <SelectItem value="Network">NETWORK</SelectItem>
                                    <SelectItem value="Other">OTHER</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Status Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <ListFilter className="w-3 h-3 text-primary" /> Status
                            </label>
                            <Select value={statusFilter} onValueChange={onStatusFilterChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="ALL STATUS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all">ALL STATUS</SelectItem>
                                    <SelectItem value="open">OPEN</SelectItem>
                                    <SelectItem value="in-progress">UNDER REPAIR</SelectItem>
                                    <SelectItem value="waiting-external">EXTERNAL LAB</SelectItem>
                                    <SelectItem value="resolved">RESOLVED</SelectItem>
                                    <SelectItem value="closed">ARCHIVED</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Tag Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <Tag className="w-3 h-3 text-primary" /> Tags
                            </label>
                            <Select value={tagFilter} onValueChange={onTagFilterChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="ALL TAGS" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="all">ALL TAGS</SelectItem>
                                    {allTags.map(tag => (
                                        <SelectItem key={tag} value={tag.toLowerCase()}>{tag.toUpperCase()}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Group By Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <LayoutGrid className="w-3 h-3 text-primary" /> Group By
                            </label>
                            <Select value={groupBy} onValueChange={onGroupByChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="NONE" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="none">NONE</SelectItem>
                                    <SelectItem value="status">STATUS</SelectItem>
                                    <SelectItem value="priority">PRIORITY</SelectItem>
                                    <SelectItem value="time_horizon">TIME HORIZON</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Sort Order Selector */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <ListFilter className="w-3 h-3 text-primary" /> Sort Order
                            </label>
                            <Select value={sortOrder} onValueChange={onSortOrderChange}>
                                <SelectTrigger className="h-14 bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/5 hover:bg-white/50 dark:hover:bg-black/50 transition-all rounded-xl font-bold text-xs uppercase">
                                    <SelectValue placeholder="NEWEST FIRST" />
                                </SelectTrigger>
                                <SelectContent className="rounded-xl border-2 shadow-2xl backdrop-blur-2xl">
                                    <SelectItem value="newest">NEWEST FIRST</SelectItem>
                                    <SelectItem value="oldest">OLDEST FIRST</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Date Picker */}
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest px-2 flex items-center gap-2">
                                <CalendarIcon className="w-3 h-3 text-primary" /> Period
                            </label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={"outline"}
                                        className={cn(
                                            "h-14 w-full justify-start text-left font-bold text-xs uppercase rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary hover:text-white transition-all",
                                            !dateRange.from && "text-muted-foreground"
                                        )}
                                    >
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {dateRange.from ? (
                                            dateRange.to ? (
                                                <span className="truncate">
                                                    {format(dateRange.from, "dd/MM")} - {format(dateRange.to, "dd/MM")}
                                                </span>
                                            ) : (
                                                format(dateRange.from, "dd/MM")
                                            )
                                        ) : (
                                            <span>TIME RANGE</span>
                                        )}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0 rounded-2xl border-2 shadow-2xl backdrop-blur-2xl" align="end">
                                    <CalendarComponent
                                        mode="range"
                                        selected={{ from: dateRange.from, to: dateRange.to }}
                                        onSelect={(range: any) => onDateRangeChange(range || { from: undefined, to: undefined })}
                                        initialFocus
                                        className="rounded-2xl"
                                    />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>

                    {/* Status Footer */}
                    <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex -space-x-2">
                                <div className="w-2 h-2 rounded-full bg-primary animate-ping" />
                                <div className="w-2 h-2 rounded-full bg-primary" />
                            </div>
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                                SCANNING: {filteredCount} / {totalCount} RECORDS MATCHED
                            </span>
                        </div>
                        <div className="text-[10px] font-black text-primary uppercase tracking-[.3em] animate-pulse">
                            READY FOR INPUT
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
