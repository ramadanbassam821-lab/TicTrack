"use client"

import { Badge } from "@/components/ui/badge"
import type { Priority, TicketStatus } from "@/lib/types"
import { cn } from "@/lib/utils"
import { useI18n } from "@/lib/i18n"

export function TicketStatusBadge({ status, compact = false }: { status: TicketStatus; compact?: boolean }) {
  const { t } = useI18n()
  const styles: Record<TicketStatus, string> = {
    open: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-900",
    assigned: "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/40 dark:text-sky-300",
    "in-progress": "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300",
    reopened: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/40 dark:text-violet-300",
    "waiting-external": "bg-orange-50 text-orange-800 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300",
    resolved: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300",
    closed: "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-slate-800",
  }
  const labels: Record<TicketStatus, string> = {
    open: t("open"),
    assigned: t("assigned"),
    "in-progress": t("underRepair"),
    reopened: t("reopened"),
    "waiting-external": t("waitingExternal"),
    resolved: t("resolved"),
    closed: t("archived"),
  }

  return (
    <Badge className={cn("rounded-full border px-2.5 py-1 font-semibold", compact ? "text-[11px]" : "text-xs", styles[status])}>
      {labels[status]}
    </Badge>
  )
}

export function TicketPriorityBadge({ priority, compact = false }: { priority?: Priority; compact?: boolean }) {
  const { t } = useI18n()
  const value = priority || "medium"
  const styles: Record<Priority, string> = {
    critical: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950/40 dark:text-red-300",
    high: "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/40 dark:text-orange-300",
    medium: "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300",
    low: "bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-900 dark:text-gray-400",
  }
  const labels: Record<Priority, string> = {
    critical: t("urgent"),
    high: t("high"),
    medium: t("normal"),
    low: t("low"),
  }

  return (
    <Badge className={cn("rounded-full border px-2.5 py-1 font-semibold", compact ? "text-[11px]" : "text-xs", styles[value])}>
      {labels[value]}
    </Badge>
  )
}
