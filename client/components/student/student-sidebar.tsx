"use client"

import { cn } from "@/lib/utils"
import Link from "next/link"
import {
    TicketIcon,
    Wrench,
    LogOut,
    User,
    Menu,
    X,
    Plus
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useI18n } from "@/lib/i18n"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface SidebarItemProps {
    id: string
    label: string
    icon: React.ElementType
    active: boolean
    onClick: (id: string) => void
}

function SidebarItem({ id, label, icon: Icon, active, onClick }: SidebarItemProps) {
    return (
        <button
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onClick(id)}
            className={cn(
                "w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                active
                    ? "bg-primary text-primary-foreground"
                    : "text-zinc-500 hover:text-primary hover:bg-primary/5"
            )}
        >
            <Icon className={cn(
                "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                active ? "text-primary-foreground" : "group-hover:text-primary"
            )} />
            <span className="font-bold text-sm tracking-tight uppercase">{label}</span>

            {active && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary-foreground/50 rounded-r-full" />
            )}
        </button>
    )
}

interface StudentSidebarProps {
    activeTab: string
    onTabChange: (id: string) => void
}

export default function StudentSidebar({ activeTab, onTabChange }: StudentSidebarProps) {
    const [isOpen, setIsOpen] = useState(false)
    const { t } = useI18n()
    const router = useRouter()

    const navItems = [
        { id: "tickets", label: t("myTickets"), icon: TicketIcon },
        { id: "common-issues", label: t("commonIssues"), icon: Wrench },
    ]

    const handleTabChange = (id: string) => {
        onTabChange(id)
        setIsOpen(false)
    }

    return (
        <>
            {isOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}
            <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label={isOpen ? t("back") : t("mainMenu")}
                aria-expanded={isOpen}
                className="fixed top-4 left-4 z-50 lg:hidden bg-background/80 backdrop-blur-md border border-border rounded-xl"
                onClick={() => setIsOpen(!isOpen)}
            >
                {isOpen ? <X /> : <Menu />}
            </Button>

            <aside className={cn(
                "fixed inset-y-0 left-0 z-40 w-72 bg-card border-r border-border flex flex-col transition-transform duration-500 lg:translate-x-0 lg:static lg:h-screen",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
            <div className="p-8">
                <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-border overflow-hidden">
                        <Image src="/ElSewedy Logo.png" alt="ElSewedy Logo" width={40} height={40} className="w-full h-full object-contain p-1" />
                    </div>
                    <div>
                        <h1 className="text-xl font-black text-foreground tracking-tighter">{t("studentPortal")}</h1>
                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] leading-none">Support Hub</p>
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-8">
                <div>
                    <h2 className="px-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em] mb-4">{t("mainMenu")}</h2>
                    <div className="space-y-1">
                        {navItems.map(item => (
                            <SidebarItem
                                key={item.id}
                                {...item}
                                active={activeTab === item.id}
                                onClick={handleTabChange}
                            />
                        ))}
                    </div>
                    <Link
                        href="/student/new-ticket"
                        onClick={() => setIsOpen(false)}
                        className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <Plus className="h-4 w-4" />
                        {t("createTicket")}
                    </Link>
                </div>
            </div>

            <div className="p-4 border-t border-border">
                <div className="bg-muted/50 rounded-2xl p-4 flex items-center gap-3 border border-border/50">
                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                        <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-foreground truncate uppercase">{t("student")}</p>
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest leading-none">{t("access")}</p>
                    </div>
                    <button
                        type="button"
                        aria-label={t("logout")}
                        onClick={() => {
                            localStorage.removeItem("currentUser")
                            router.push("/")
                        }}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </div>
            </aside>
        </>
    )
}
