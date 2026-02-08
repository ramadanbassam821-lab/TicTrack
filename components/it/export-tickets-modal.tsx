"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { ScrollArea } from "@/components/ui/scroll-area"
import { format } from "date-fns"
import { Download, FileSpreadsheet, CheckSquare, Square } from "lucide-react"
import type { Ticket } from "@/lib/types"

interface ExportTicketsModalProps {
    isOpen: boolean
    onClose: () => void
    tickets: Ticket[]
}

const AVAILABLE_COLUMNS: { id: keyof Ticket | "tags_list"; label: string }[] = [
    { id: "id", label: "Ticket ID" },
    { id: "studentName", label: "Student Name" },
    { id: "studentEmail", label: "Student Email" },
    { id: "studentId", label: "Student ID" },
    { id: "department", label: "Department" },
    { id: "year", label: "Year" },
    { id: "classYear", label: "Class Year" },
    { id: "deviceType", label: "Device Type" },
    { id: "issueCategory", label: "Category" },
    { id: "issueType", label: "Issue Type" },
    { id: "issueDescription", label: "Description" },
    { id: "status", label: "Status" },
    { id: "priority", label: "Priority" },
    { id: "createdAt", label: "Created Date" },
    { id: "updatedAt", label: "Last Updated" },
    { id: "deviceIpAddress", label: "IP Address" },
    { id: "deviceMacAddress", label: "MAC Address" },
    { id: "tags_list", label: "Tags" },
    { id: "notes", label: "Notes" },
    { id: "internalNotes", label: "Internal Notes" },
    { id: "estimatedRepairTime", label: "Est. Repair Time" },
    { id: "assignedEngineer", label: "Assigned Engineer" },
    { id: "isExternal", label: "Is External" },
    { id: "externalRepairCompany", label: "External Company" },
    { id: "externalTrackingNumber", label: "Tracking Number" },
]

export default function ExportTicketsModal({ isOpen, onClose, tickets }: ExportTicketsModalProps) {
    const [selectedColumns, setSelectedColumns] = useState<Set<string>>(
        new Set([
            "id",
            "studentName",
            "issueCategory",
            "status",
            "priority",
            "createdAt",
            "deviceType",
        ])
    )

    const toggleColumn = (columnId: string) => {
        const newSelected = new Set(selectedColumns)
        if (newSelected.has(columnId)) {
            newSelected.delete(columnId)
        } else {
            newSelected.add(columnId)
        }
        setSelectedColumns(newSelected)
    }

    const toggleAll = () => {
        if (selectedColumns.size === AVAILABLE_COLUMNS.length) {
            setSelectedColumns(new Set())
        } else {
            setSelectedColumns(new Set(AVAILABLE_COLUMNS.map((c) => c.id)))
        }
    }

    const handleExport = () => {
        if (selectedColumns.size === 0) return

        // Create CSV Header
        const headers = AVAILABLE_COLUMNS.filter((c) => selectedColumns.has(c.id)).map((c) => c.label)

        // Create CSV Rows
        const rows = tickets.map((ticket) => {
            return AVAILABLE_COLUMNS.filter((c) => selectedColumns.has(c.id)).map((c) => {
                const key = c.id

                if (key === "tags_list") {
                    return `"${(ticket.tags || []).join(", ")}"`
                }

                const value = ticket[key as keyof Ticket]

                if (value instanceof Date) {
                    return `"${format(new Date(value), "yyyy-MM-dd HH:mm:ss")}"`
                }

                if (value === null || value === undefined) return '""'

                // Escape double quotes and wrap in quotes
                const stringValue = String(value).replace(/"/g, '""')
                return `"${stringValue}"`
            }).join(",")
        })

        const csvContent = [headers.join(","), ...rows].join("\n")
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
        const url = URL.createObjectURL(blob)
        const link = document.createElement("a")
        link.setAttribute("href", url)
        link.setAttribute("download", `tickets_export_${format(new Date(), "yyyyMMdd_HHmm")}.csv`)
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        onClose()
    }

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-3xl border-2 border-border/50 text-foreground p-0 gap-0 overflow-hidden shadow-2xl rounded-3xl">
                <DialogHeader className="p-6 border-b border-border/50 bg-muted/20">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-2xl bg-green-500/10 border border-green-500/20">
                            <FileSpreadsheet className="w-6 h-6 text-green-500" />
                        </div>
                        <div>
                            <DialogTitle className="text-xl font-black uppercase tracking-tight">Export Data Stream</DialogTitle>
                            <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                                Select data points for CSV extraction
                            </p>
                        </div>
                    </div>
                </DialogHeader>

                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                            Available Fields ({selectedColumns.size}/{AVAILABLE_COLUMNS.length})
                        </p>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={toggleAll}
                            className="text-xs font-black uppercase tracking-widest hover:bg-muted text-primary"
                        >
                            {selectedColumns.size === AVAILABLE_COLUMNS.length ? (
                                <>
                                    <Square className="w-4 h-4 mr-2" /> Deselect All
                                </>
                            ) : (
                                <>
                                    <CheckSquare className="w-4 h-4 mr-2" /> Select All
                                </>
                            )}
                        </Button>
                    </div>

                    <ScrollArea className="h-[400px] pr-4">
                        <div className="grid grid-cols-2 gap-3">
                            {AVAILABLE_COLUMNS.map((column) => (
                                <div
                                    key={column.id}
                                    onClick={() => toggleColumn(column.id)}
                                    className={`
                    flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all group
                    ${selectedColumns.has(column.id)
                                            ? "bg-primary/5 border-primary/50"
                                            : "bg-muted/30 border-transparent hover:bg-muted/50 hover:border-border"
                                        }
                  `}
                                >
                                    <Checkbox
                                        checked={selectedColumns.has(column.id)}
                                        onCheckedChange={() => toggleColumn(column.id)}
                                        className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                                    />
                                    <span className={`text-sm font-bold uppercase tracking-wide ${selectedColumns.has(column.id) ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                                        {column.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                <div className="p-6 border-t border-border/50 bg-muted/20 flex items-center justify-end gap-3">
                    <Button
                        variant="ghost"
                        onClick={onClose}
                        className="font-black text-xs uppercase tracking-widest"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={handleExport}
                        disabled={selectedColumns.size === 0}
                        className="bg-green-600 hover:bg-green-700 text-white font-black text-xs uppercase tracking-widest px-8 shadow-lg shadow-green-600/20"
                    >
                        <Download className="w-4 h-4 mr-2" />
                        Download CSV
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
