"use client"

import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

export type TicketChipStatus = "all" | "open" | "in-progress" | "resolved"

export default function TicketFilterChips({
  value,
  onChange,
  counts,
}: {
  value: TicketChipStatus
  onChange: (value: TicketChipStatus) => void
  counts?: Partial<Record<TicketChipStatus, number>>
}) {
  const { t } = useI18n()
  const options: { value: TicketChipStatus; label: string }[] = [
    { value: "all", label: t("allTickets") },
    { value: "open", label: t("open") },
    { value: "in-progress", label: t("underRepair") },
    { value: "resolved", label: t("resolved") },
  ]

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Ticket status filters">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={cn(
            "inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm font-semibold transition-colors",
            value === option.value
              ? "border-primary bg-primary text-primary-foreground shadow-sm"
              : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:bg-muted/60"
          )}
        >
          {option.label}
          {counts?.[option.value] !== undefined && (
            <span className={cn("text-xs", value === option.value ? "text-primary-foreground/80" : "text-muted-foreground")}>
              {counts[option.value]}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
