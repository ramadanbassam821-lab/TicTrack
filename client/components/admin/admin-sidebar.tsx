"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    CheckSquare,
    LogOut,
    LayoutDashboard
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useI18n } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useRouter } from "next/navigation"
import Image from "next/image"

const sidebarItems = [
    {
        icon: LayoutDashboard,
        label: "tickets",
        href: "/it",
        color: "text-zinc-100",
    },
    {
        icon: CheckSquare,
        label: "awaitingApproval",
        href: "/admin/approval",
        color: "text-red-500",
    },
]

export function AdminSidebar() {
    const pathname = usePathname()
    const { t } = useI18n()
    const router = useRouter()

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-80 bg-[#09090b] border-r border-zinc-800 z-50 flex flex-col">
            { }
            <div className="h-24 flex items-center px-8 border-b border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-red-600/20 overflow-hidden">
                        <Image src="/ElSewedy Logo.png" alt="ElSewedy Logo" width={40} height={40} className="w-full h-full object-contain p-1" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-white tracking-tighter italic leading-none">FINANCE</h1>
                        <p className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-tight">Admin Approval</p>
                    </div>
                </div>
            </div>

            { }
            <nav className="flex-1 px-4 py-8 space-y-2">
                {sidebarItems.map((item) => {
                    const isActive = pathname === item.href
                    const Icon = item.icon

                    return (
                        <Link key={item.href} href={item.href}>
                            <div
                                className={cn(
                                    "flex items-center gap-4 px-4 py-4 rounded-xl transition-all duration-300 group relative overflow-hidden",
                                    isActive
                                        ? "bg-zinc-900/50 text-white border border-zinc-800"
                                        : "text-zinc-500 hover:bg-zinc-900/30 hover:text-zinc-300"
                                )}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600 rounded-r-full" />
                                )}

                                <Icon className={cn(
                                    "w-5 h-5 transition-colors",
                                    isActive ? "text-red-500" : "text-zinc-600 group-hover:text-zinc-400"
                                )} />
                                <span className="font-bold tracking-wide uppercase text-xs">{t(item.label as "tickets" | "awaitingApproval")}</span>
                            </div>
                        </Link>
                    )
                })}
            </nav>

            { }
            <div className="p-4 border-t border-zinc-800 space-y-3">
                <LanguageSwitcher className="w-full justify-center bg-zinc-900" />
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 h-12 text-zinc-500 hover:text-red-500 hover:bg-red-950/20 px-4 rounded-xl"
                    onClick={() => {
                        localStorage.removeItem("currentUser")
                        router.push("/")
                    }}
                >
                    <LogOut className="w-5 h-5" />
                    <span className="font-bold uppercase text-xs tracking-wider">{t("logoutSystem")}</span>
                </Button>
            </div>
        </aside>
    )
}
