"use client"
import { useState, useMemo } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LogOut, Plus, TicketIcon, Wrench, ArrowLeft } from "lucide-react"
import TicketList from "@/components/student/ticket-list"
import CommonIssues from "@/components/student/common-issues"
import type { Ticket } from "@/lib/types"
import TicketForm from "@/components/student/ticket-form"

import StudentSidebar from "@/components/student/student-sidebar"
import StudentOverview from "@/components/student/student-overview"

export default function StudentPortal() {
  const [editingTicket, setEditingTicket] = useState<Ticket | null>(null)
  const [activeTab, setActiveTab] = useState("overview")

  const handleLogout = () => {
    window.location.href = "/"
  }

  const handleCloseEdit = () => {
    setEditingTicket(null)
  }

  const initialData = useMemo(() => {
    if (!editingTicket) return undefined
    return {
      studentName: editingTicket.studentName,
      department: editingTicket.department as any,
      year: editingTicket.year as any,
      classYear: editingTicket.classYear,
      instructorName: editingTicket.instructorName,
      deviceType: editingTicket.deviceType as any,
      deviceMacAddress: editingTicket.deviceMacAddress,
      issueCategory: editingTicket.issueCategory,
      issueDescription: editingTicket.issueDescription,
      priority: editingTicket.priority as any,
      tags: editingTicket.tags || [],
    }
  }, [editingTicket])

  if (editingTicket) {
    return (
      <div className="min-h-screen bg-muted/30 relative overflow-x-hidden">
        {/* Background Decorative Elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl opacity-50 translate-y-[-50%]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl opacity-50 translate-y-[50%]" />
        </div>

        <header className="border-b border-border/50 bg-background/80 backdrop-blur-md sticky top-0 z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleCloseEdit}
                className="hover:bg-muted rounded-full w-10 h-10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-foreground">Edit Support Ticket</h1>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">Update Dispatch #{editingTicket.id}</p>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 max-w-none">
          <TicketForm
            onTicketCreated={handleCloseEdit}
            editingTicketId={editingTicket.id}
            initialData={initialData}
          />
        </main>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <StudentSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase italic">
                {activeTab === 'overview' ? 'Terminal Overview' :
                  activeTab === 'tickets' ? 'Service Records' : 'Knowledge Base'}
              </h1>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.2em]">Student Access / Command Center</p>
            </div>
            {activeTab === 'tickets' && (
              <Link href="/student/new-ticket">
                <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-primary/20 transition-all rounded-xl h-11 px-6">
                  <Plus className="w-4 h-4" />
                  <span className="uppercase font-black text-xs tracking-widest">Execute New Request</span>
                </Button>
              </Link>
            )}
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'overview' && <StudentOverview />}

          {activeTab === 'tickets' && (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <TicketList onEdit={(ticket) => setEditingTicket(ticket)} />
            </div>
          )}

          {activeTab === 'common-issues' && (
            <CommonIssues />
          )}
        </div>
      </main>
    </div>
  )
}

