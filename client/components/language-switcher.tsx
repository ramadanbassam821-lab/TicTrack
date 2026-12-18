"use client"

import { Languages } from "lucide-react"
import { useI18n } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useI18n()

  return (
    <div className={cn("inline-flex items-center rounded-xl border border-border bg-background p-1", className)} aria-label="Language">
      <Languages className="mx-1 h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <button
        type="button"
        aria-label="English"
        aria-pressed={language === "en"}
        onClick={() => setLanguage("en")}
        className={cn("h-8 rounded-lg px-2.5 text-xs font-bold transition", language === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
      >
        EN
      </button>
      <button
        type="button"
        aria-label="العربية"
        aria-pressed={language === "ar"}
        onClick={() => setLanguage("ar")}
        className={cn("h-8 rounded-lg px-2.5 text-xs font-bold transition", language === "ar" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
      >
        AR
      </button>
    </div>
  )
}
