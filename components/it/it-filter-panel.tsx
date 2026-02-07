"use client"

import { useState, useEffect, useMemo } from "react"
import { Search, Filter, X, ChevronDown, Tag, User, AlertCircle, Laptop, GraduationCap, Hash, Check, ChevronsUpDown } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { getAllUniqueTags } from "@/lib/ticket-data"

import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"

interface ITFilterPanelProps {
    searchQuery: string
    onSearchChange: (query: string) => void
    priorityFilter: string
    onPriorityFilterChange: (value: string) => void
    categoryFilter: string
    onCategoryFilterChange: (value: string) => void
    gradeFilter: string
    onGradeFilterChange: (value: string) => void
    departmentFilter: string
    onDepartmentFilterChange: (value: string) => void
    tagFilter: string
    onTagFilterChange: (value: string) => void
    dateRange: { from: Date | undefined; to: Date | undefined }
    onDateRangeChange: (range: { from: Date | undefined; to: Date | undefined }) => void
    onReset: () => void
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
    departmentFilter,
    onDepartmentFilterChange,
    tagFilter,
    onTagFilterChange,
    dateRange,
    onDateRangeChange,
    onReset
}: ITFilterPanelProps) {
    const [open, setOpen] = useState(false)
    const [availableTags, setAvailableTags] = useState<string[]>([])

    useEffect(() => {
        const tags = getAllUniqueTags()
        setAvailableTags(tags)
    }, [])

    const selectedTagLabel = useMemo(() => {
        if (tagFilter === "all") return "All Tags"
        const tag = availableTags.find(t => t.toLowerCase() === tagFilter.toLowerCase())
        return tag || tagFilter
    }, [tagFilter, availableTags])

    return (
        <div className="bg-zinc-900/40 backdrop-blur-xl border-2 border-zinc-800/50 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 group-hover:bg-red-600/10 transition-colors duration-700 pointer-events-none" />

            <div className="space-y-8 relative z-10">
                {/* Search Bar - Full Width */}
                <div className="w-full space-y-3">
                    <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                        <Search className="w-3 h-3 text-red-500" />
                        Active Scan / Universal Search
                    </label>
                    <div className="relative group/input">
                        <Input
                            placeholder="Search by Tracking #, ID, Name, Email, Issue, MAC Address..."
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="h-16 pl-14 pr-6 text-base font-bold rounded-2xl border-2 border-zinc-800 bg-black/50 focus-visible:ring-red-500/20 focus-visible:border-red-500/50 transition-all shadow-lg text-white placeholder:text-zinc-700"
                        />
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within/input:text-red-500 transition-colors" />
                    </div>
                </div>

                {/* Filter Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">

                    {/* Priority Filter */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <AlertCircle className="w-3 h-3 text-red-500" />
                            Priority
                        </label>
                        <Select value={priorityFilter} onValueChange={onPriorityFilterChange}>
                            <SelectTrigger className="h-14 rounded-xl border-2 border-zinc-800 bg-black/50 font-bold text-sm focus:ring-red-500/20 text-white">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-2 border-zinc-800 bg-zinc-900 shadow-2xl">
                                <SelectItem value="all" className="font-bold py-3 text-white">All Levels</SelectItem>
                                <SelectItem value="critical" className="font-black py-3 text-red-600">Critical</SelectItem>
                                <SelectItem value="high" className="font-bold py-3 text-orange-500">High</SelectItem>
                                <SelectItem value="medium" className="font-bold py-3 text-zinc-400">Medium</SelectItem>
                                <SelectItem value="low" className="font-bold py-3 text-zinc-600">Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Category Filter */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <Laptop className="w-3 h-3 text-red-500" />
                            Category
                        </label>
                        <Select value={categoryFilter} onValueChange={onCategoryFilterChange}>
                            <SelectTrigger className="h-14 rounded-xl border-2 border-zinc-800 bg-black/50 font-bold text-sm focus:ring-red-500/20 text-white">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-2 border-zinc-800 bg-zinc-900 shadow-2xl">
                                <SelectItem value="all" className="font-bold py-3 text-white">All Types</SelectItem>
                                <SelectItem value="hardware" className="font-bold py-3 text-white">Hardware</SelectItem>
                                <SelectItem value="software" className="font-bold py-3 text-white">Software</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Grade Filter */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <GraduationCap className="w-3 h-3 text-red-500" />
                            Grade
                        </label>
                        <Select value={gradeFilter} onValueChange={onGradeFilterChange}>
                            <SelectTrigger className="h-14 rounded-xl border-2 border-zinc-800 bg-black/50 font-bold text-sm focus:ring-red-500/20 text-white">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-2 border-zinc-800 bg-zinc-900 shadow-2xl">
                                <SelectItem value="all" className="font-bold py-3 text-white">All Grades</SelectItem>
                                <SelectItem value="senior" className="font-bold py-3 text-white">Seniors</SelectItem>
                                <SelectItem value="wheeler" className="font-bold py-3 text-white">Wheelers</SelectItem>
                                <SelectItem value="junior" className="font-bold py-3 text-white">Juniors</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Department Filter */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <Hash className="w-3 h-3 text-red-500" />
                            Department
                        </label>
                        <Select value={departmentFilter} onValueChange={onDepartmentFilterChange}>
                            <SelectTrigger className="h-14 rounded-xl border-2 border-zinc-800 bg-black/50 font-bold text-sm focus:ring-red-500/20 text-white">
                                <SelectValue placeholder="All" />
                            </SelectTrigger>
                            <SelectContent className="rounded-xl border-2 border-zinc-800 bg-zinc-900 shadow-2xl">
                                <SelectItem value="all" className="font-bold py-3 text-white">All Depts</SelectItem>
                                <SelectItem value="IS" className="font-bold py-3 text-white">Information Systems</SelectItem>
                                <SelectItem value="CS" className="font-bold py-3 text-white">Computer Science</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Tag Filter - Searchable Combobox */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <Tag className="w-3 h-3 text-red-500" />
                            Tag
                        </label>
                        <Popover open={open} onOpenChange={setOpen}>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    role="combobox"
                                    aria-expanded={open}
                                    className="h-14 w-full justify-between rounded-xl border-2 border-zinc-800 bg-black/50 font-bold text-sm hover:bg-zinc-900 text-white"
                                >
                                    <span className="truncate">{selectedTagLabel}</span>
                                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-[280px] p-0 rounded-xl border-2 border-zinc-800 bg-zinc-900 shadow-2xl" align="start">
                                <Command className="bg-transparent">
                                    <CommandInput placeholder="Search tags..." className="h-12 text-white" />
                                    <CommandList>
                                        <CommandEmpty className="text-zinc-500 py-6 text-center text-sm">No tags found.</CommandEmpty>
                                        <CommandGroup>
                                            <CommandItem
                                                key="all"
                                                value="all"
                                                onSelect={() => {
                                                    onTagFilterChange("all")
                                                    setOpen(false)
                                                }}
                                                className="text-white font-bold"
                                            >
                                                <Check
                                                    className={cn(
                                                        "mr-2 h-4 w-4",
                                                        tagFilter === "all" ? "opacity-100 text-red-500" : "opacity-0"
                                                    )}
                                                />
                                                All Tags
                                            </CommandItem>
                                            {availableTags.map((tag) => (
                                                <CommandItem
                                                    key={tag}
                                                    value={tag}
                                                    onSelect={(currentValue) => {
                                                        onTagFilterChange(currentValue)
                                                        setOpen(false)
                                                    }}
                                                    className="text-white"
                                                >
                                                    <Check
                                                        className={cn(
                                                            "mr-2 h-4 w-4",
                                                            tagFilter.toLowerCase() === tag.toLowerCase() ? "opacity-100 text-red-500" : "opacity-0"
                                                        )}
                                                    />
                                                    {tag}
                                                </CommandItem>
                                            ))}
                                        </CommandGroup>
                                    </CommandList>
                                </Command>
                            </PopoverContent>
                        </Popover>
                    </div>

                    {/* Date Range Picker */}
                    <div className="space-y-3">
                        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                            <CalendarIcon className="w-3 h-3 text-red-500" />
                            Date Range
                        </label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    variant="outline"
                                    className={cn(
                                        "h-14 w-full justify-start text-left font-bold rounded-xl border-2 border-zinc-800 bg-black/50 text-white hover:bg-zinc-900",
                                        !dateRange && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                    {dateRange?.from ? (
                                        dateRange.to ? (
                                            <>
                                                {format(dateRange.from, "LLL dd, y")} -{" "}
                                                {format(dateRange.to, "LLL dd, y")}
                                            </>
                                        ) : (
                                            format(dateRange.from, "LLL dd, y")
                                        )
                                    ) : (
                                        <span>Pick a date</span>
                                    )}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 border-2 border-zinc-800 bg-zinc-900 rounded-xl shadow-2xl" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={dateRange?.from}
                                    selected={dateRange as DateRange}
                                    onSelect={(range) => onDateRangeChange(range as { from: Date | undefined; to: Date | undefined })}
                                    numberOfMonths={1}
                                    className="bg-zinc-950 text-white p-3"
                                />
                            </PopoverContent>
                        </Popover>
                    </div>

                    {/* Reset Button */}
                    <div className="flex flex-col justify-end">
                        <Button
                            variant="outline"
                            onClick={onReset}
                            className="h-14 rounded-xl border-2 border-zinc-800 bg-zinc-900/50 font-black text-xs uppercase tracking-[0.2em] gap-3 px-6 hover:bg-red-600 hover:text-white hover:border-red-600 transition-all active:scale-95 text-white"
                        >
                            <X className="w-4 h-4" />
                            Reset
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
