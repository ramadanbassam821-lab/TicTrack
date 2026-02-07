"use client"

import { Search, SlidersHorizontal, Calendar, Monitor, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

interface AdminFilterPanelProps {
    searchQuery: string
    onSearchChange: (value: string) => void
    statusFilter: 'all' | 'approved' | 'rejected' | 'pending'
    onStatusFilterChange: (value: 'all' | 'approved' | 'rejected' | 'pending') => void
    deviceFilter: string
    onDeviceFilterChange: (value: string) => void
    showStatusFilter?: boolean
}

export default function AdminFilterPanel({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    deviceFilter,
    onDeviceFilterChange,
    showStatusFilter = true
}: AdminFilterPanelProps) {

    return (
        <div className="bg-[#09090b] border-b border-zinc-800 sticky top-0 z-30 p-6">
            <div className="flex flex-col lg:flex-row gap-6">

                {/* Search Bar - Big & Prominent */}
                <div className="flex-1 relative group">
                    <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                        <Search className="h-6 w-6 text-zinc-500 group-focus-within:text-red-600 transition-colors" />
                    </div>
                    <Input
                        placeholder="Search by Student Name, ID, Model, or Company..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="h-14 pl-14 text-lg font-bold bg-zinc-900 border-2 border-zinc-800 text-white rounded-2xl focus-visible:ring-red-600/20 focus-visible:border-red-600 transition-all placeholder:text-zinc-600"
                    />
                </div>

                {/* Filters Grid */}
                <div className="flex items-center gap-4">

                    {/* Status Tabs (Optional) */}
                    {showStatusFilter && (
                        <div className="h-14 bg-zinc-900 p-1.5 rounded-2xl border-2 border-zinc-800 flex items-center">
                            <button
                                onClick={() => onStatusFilterChange('all')}
                                className={`px-4 h-full rounded-xl text-xs font-black uppercase tracking-wider transition-all ${statusFilter === 'all' ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'}`}
                            >
                                All
                            </button>
                            <button
                                onClick={() => onStatusFilterChange('approved')}
                                className={`px-4 h-full rounded-xl text-xs font-black uppercase tracking-wider transition-all ${statusFilter === 'approved' ? 'bg-green-900/30 text-green-500 border border-green-900/50' : 'text-zinc-500 hover:text-green-500'}`}
                            >
                                Approved
                            </button>
                            <button
                                onClick={() => onStatusFilterChange('rejected')}
                                className={`px-4 h-full rounded-xl text-xs font-black uppercase tracking-wider transition-all ${statusFilter === 'rejected' ? 'bg-red-900/30 text-red-500 border border-red-900/50' : 'text-zinc-500 hover:text-red-500'}`}
                            >
                                Rejected
                            </button>
                        </div>
                    )}

                    {/* Device Type Select */}
                    <Select value={deviceFilter} onValueChange={onDeviceFilterChange}>
                        <SelectTrigger className="h-14 w-[180px] bg-zinc-900 border-2 border-zinc-800 text-white rounded-2xl font-bold focus:ring-red-600/20 focus:border-red-600">
                            <div className="flex items-center gap-2">
                                <Monitor className="w-4 h-4 text-zinc-500" />
                                <SelectValue placeholder="Device Type" />
                            </div>
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-900 border-2 border-zinc-800 text-white rounded-xl font-bold">
                            <SelectItem value="all">All Devices</SelectItem>
                            <SelectItem value="HP Zbook G3">HP Zbook G3</SelectItem>
                            <SelectItem value="HP Silver">HP Silver</SelectItem>
                            <SelectItem value="Dell Latitude">Dell Latitude</SelectItem>
                        </SelectContent>
                    </Select>

                    {/* Date Range (Mock for UI) */}
                    <Button variant="outline" className="h-14 px-6 border-2 border-zinc-800 rounded-2xl font-bold bg-zinc-900 text-zinc-400 gap-2 hover:bg-zinc-800 hover:text-white hover:border-red-600/50">
                        <Calendar className="w-4 h-4" />
                        <span className="hidden xl:inline">Filter Date</span>
                    </Button>

                    {/* Clear Filters */}
                    {(searchQuery || deviceFilter !== "all" || (showStatusFilter && statusFilter !== "all")) && (
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                                onSearchChange("")
                                onDeviceFilterChange("all")
                                onStatusFilterChange("all")
                            }}
                            className="h-14 w-14 rounded-2xl text-red-500 hover:bg-red-950/30 hover:text-red-400"
                        >
                            <X className="w-5 h-5" />
                        </Button>
                    )}

                </div>
            </div>
        </div>
    )
}
