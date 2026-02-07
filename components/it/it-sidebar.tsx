"use client"

import { cn } from "@/lib/utils"
import {
    Zap,
    AlertCircle,
    LayoutDashboard,
    ClipboardList,
    UserCheck,
    Wrench,
    CheckCircle2,
    Archive,
    Menu,
    X,
    ShieldAlert,
    Calendar,
    Settings,
    LogOut,
    RotateCcw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

interface SidebarItemProps {
    id: string
    label: string
    icon: React.ElementType
    active: boolean
    onClick: (id: string) => void
    count?: number
    urgent?: boolean
}

function SidebarItem({ id, label, icon: Icon, active, onClick, count, urgent }: SidebarItemProps) {
    return (
        <button
            onClick={() => onClick(id)}
            className={cn(
                "w-full flex items-center justify-between px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                active
                    ? "bg-red-600 text-white shadow-[0_10px_20px_rgba(220,38,38,0.3)]"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
            )}
        >
            <div className="flex items-center gap-4 relative z-10">
                <Icon className={cn(
                    "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                    active ? "text-white" : "group-hover:text-red-500"
                )} />
                <span className="font-bold text-sm tracking-tight uppercase">{label}</span>
            </div>

            {count !== undefined && count > 0 && (
                <span className={cn(
                    "px-2 py-0.5 rounded-lg text-[10px] font-black relative z-10",
                    active
                        ? "bg-white/20 text-white"
                        : urgent
                            ? "bg-red-500 text-white animate-pulse"
                            : "bg-zinc-800 text-zinc-400"
                )}>
                    {count}
                </span>
            )}

            {active && (
                <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-red-500 opacity-100" />
            )}
        </button>
    )
}

interface ITSidebarProps {
    activeTab: string
    onTabChange: (id: string) => void
    statusCounts: Record<string, number>
}

export default function ITSidebar({ activeTab, onTabChange, statusCounts }: ITSidebarProps) {
    const [isOpen, setIsOpen] = useState(false)

    const navItems = [
        { id: "overview", label: "Overview", icon: Zap },
        { id: "overdue", label: "Overdue", icon: AlertCircle, urgent: true, count: statusCounts.overdue },
        { id: "all", label: "All Dispatch", icon: LayoutDashboard, count: statusCounts.all },
    ]

    const statusItems = [
        { id: "open", label: "Open / New", icon: ShieldAlert, count: statusCounts.open },
        { id: "reopened", label: "Reopened", icon: RotateCcw, count: statusCounts.reopened },
        { id: "in-progress", label: "Under Repair", icon: Wrench, count: statusCounts["in-progress"] },
        { id: "resolved", label: "Resolved", icon: CheckCircle2, count: statusCounts.resolved },
        { id: "closed", label: "Archived", icon: Archive, count: statusCounts.closed },
    ]

    return (
        <>
            <Button
                variant="ghost"
                size="icon"
                className="fixed top-4 left-4 z-50 lg:hidden bg-background/80 backdrop-blur-md border border-border rounded-xl"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X /> : <Menu />}
            </Button>

            <aside className={cn(
                "fixed inset-y-0 left-0 z-40 w-72 bg-black border-r border-zinc-800/50 flex flex-col transition-transform duration-500 lg:translate-x-0 lg:static lg:h-screen",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Logo Section */}
                <div className="p-8">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-lg shadow-red-600/20 overflow-hidden">
                            <img src="/ElSewedy Logo.png" alt="ElSewedy Logo" className="w-full h-full object-contain p-1" />
                        </div>
                        <div>
                            <h1 className="text-xl font-black text-white tracking-tighter italic">IT COMMAND</h1>
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.2em] leading-none">Response Force</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8 custom-scrollbar">
                    <div>
                        <h2 className="px-4 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Command Center</h2>
                        <div className="space-y-1">
                            {navItems.map(item => (
                                <SidebarItem
                                    key={item.id}
                                    {...item}
                                    active={activeTab === item.id}
                                    onClick={onTabChange}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="px-4 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Field Status</h2>
                        <div className="space-y-1">
                            {statusItems.map(item => (
                                <SidebarItem
                                    key={item.id}
                                    {...item}
                                    active={activeTab === item.id}
                                    onClick={onTabChange}
                                />
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="px-4 text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mb-4">Operations</h2>
                        <div className="space-y-1">
                            {/* Removed Shift Schedule and System Settings as requested */}
                        </div>
                    </div>
                </div>

                {/* Footer info / User block */}
                <div className="p-4 border-t border-zinc-800/50">
                    <div className="bg-zinc-900/50 rounded-2xl p-4 flex items-center gap-3 border border-zinc-800/50">
                        <div className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400">
                            <Archive className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">ADMIN_ALPHA</p>
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-widest">Technician</p>
                        </div>
                        <button
                            onClick={() => window.location.href = "/"}
                            className="text-zinc-500 hover:text-red-500 transition-colors"
                        >
                            <LogOut className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    )
}
