"use client"

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Ticket, TicketStatus } from '@/lib/types'
import { ChevronDown } from 'lucide-react'
import { LoadingLogo } from '@/components/ui/loading-logo'

interface LazyTicketColumnProps {
    status: TicketStatus
    label: string
    tickets: Ticket[]
    expandedTicket: string | null
    setExpandedTicket: (id: string | null) => void
    onStatusChange: (ticketId: string, newStatus: TicketStatus) => void
    allStatuses: TicketStatus[]
    statusLabels: Record<TicketStatus, string>
}

export function LazyTicketColumn({
    status,
    label,
    tickets,
    expandedTicket,
    setExpandedTicket,
    onStatusChange,
    allStatuses,
    statusLabels
}: LazyTicketColumnProps) {
    const [visibleCount, setVisibleCount] = useState(10)
    const observerRef = useRef<IntersectionObserver | null>(null)
    const sentinelRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        setVisibleCount(10)
    }, [tickets])

    useEffect(() => {
        if (observerRef.current) observerRef.current.disconnect()

        observerRef.current = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && visibleCount < tickets.length) {
                    setVisibleCount((prev) => Math.min(prev + 10, tickets.length))
                }
            },
            { rootMargin: "200px" }
        )

        if (sentinelRef.current) observerRef.current.observe(sentinelRef.current)

        return () => observerRef.current?.disconnect()
    }, [tickets.length, visibleCount])

    const visibleTickets = tickets.slice(0, visibleCount)

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">{label}</h3>
                <Badge variant="outline">{tickets.length}</Badge>
            </div>

            <div className="space-y-3">
                {tickets.length === 0 ? (
                    <Card className="border-dashed">
                        <CardContent className="pt-8 pb-8 text-center">
                            <p className="text-sm text-muted-foreground">No tickets</p>
                        </CardContent>
                    </Card>
                ) : (
                    <>
                        {visibleTickets.map(ticket => (
                            <Card key={ticket.id} className="hover:shadow-md transition-shadow cursor-pointer">
                                <CardHeader
                                    className="pb-3 cursor-pointer"
                                    onClick={() => setExpandedTicket(expandedTicket === ticket.id ? null : ticket.id)}
                                >
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1">
                                            <div className="font-semibold text-sm">{ticket.id}</div>
                                            <p className="text-xs text-muted-foreground mt-1">{ticket.studentName}</p>
                                        </div>
                                        <ChevronDown className={`w-4 h-4 transition-transform ${expandedTicket === ticket.id ? 'rotate-180' : ''}`} />
                                    </div>
                                </CardHeader>

                                {expandedTicket === ticket.id && (
                                    <CardContent className="border-t border-border pt-4 space-y-4">
                                        <div className="space-y-2">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Device</p>
                                            <p className="text-sm font-medium">{ticket.deviceType}</p>
                                            <p className="text-xs text-muted-foreground">{ticket.deviceMacAddress}</p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Issue</p>
                                            <p className="text-sm">{ticket.issueDescription}</p>
                                        </div>

                                        <div className="space-y-2">
                                            <p className="text-xs text-muted-foreground uppercase tracking-wide">Department</p>
                                            <p className="text-sm font-medium">{ticket.department}</p>
                                        </div>

                                        {ticket.internalNotes && (
                                            <div className="space-y-2 bg-muted/50 p-2 rounded">
                                                <p className="text-xs text-muted-foreground uppercase tracking-wide">Internal Notes</p>
                                                <p className="text-sm">{ticket.internalNotes}</p>
                                            </div>
                                        )}

                                        <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                                            {allStatuses
                                                .filter(s => s !== status)
                                                .slice(0, 2)
                                                .map(nextStatus => (
                                                    <Button
                                                        key={nextStatus}
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={(e) => {
                                                            e.stopPropagation()
                                                            onStatusChange(ticket.id, nextStatus)
                                                        }}
                                                        className="text-xs"
                                                    >
                                                        Move to {statusLabels[nextStatus]}
                                                    </Button>
                                                ))}
                                        </div>
                                    </CardContent>
                                )}
                            </Card>
                        ))}

                        {/* Infinite Scroll Sentinel */}
                        <div ref={sentinelRef} className="h-10 flex items-center justify-center w-full">
                            {visibleCount < tickets.length && (
                                <div className="scale-50 opacity-50">
                                    <LoadingLogo />
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
