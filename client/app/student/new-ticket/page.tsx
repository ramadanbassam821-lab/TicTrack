"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import TicketForm from "@/components/student/ticket-form"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useI18n } from "@/lib/i18n"
import { useRouter } from "next/navigation"

export default function NewTicketPage() {
  const { t } = useI18n()
  const router = useRouter()
  return (
    <div className="min-h-screen bg-muted/30 relative">
      { }
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-3xl opacity-50 translate-y-[-50%]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl opacity-50 translate-y-[50%]" />
      </div>

      <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <Link href="/student">
              <Button variant="ghost" size="icon" className="hover:bg-muted rounded-full w-10 h-10">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-foreground">{t("createSupportTicket")}</h1>
              <p className="text-xs text-muted-foreground font-medium">{t("getHelp")}</p>
            </div>
            <ModeToggle />
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      { }
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-none">
        <TicketForm onTicketCreated={() => router.push("/student")} />
      </main>
    </div>
  )
}
