'use client'

import { useMemo, useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { getTickets, updateTicket } from '@/lib/ticket-data'
import { Ticket, TicketStatus } from '@/lib/types'
import { ChevronDown } from 'lucide-react'

const STATUSES: TicketStatus[] = ['open', 'reopened', 'assigned', 'in-progress', 'waiting-external', 'resolved', 'closed']

const statusLabels: Record<TicketStatus, string> = {
  'open': 'Open',
  'reopened': 'Reopened',
  'assigned': 'Assigned',
  'in-progress': 'In Progress',
  'waiting-external': 'External Repair',
  'resolved': 'Resolved',
  'closed': 'Closed',
}

import { LazyTicketColumn } from './lazy-ticket-column'

export default function TicketBoard() {
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTickets = async () => {
      const data = await getTickets()
      setTickets(data)
      setLoading(false)
    }
    fetchTickets()
    // Poll every 5 seconds to keep board updated
    const interval = setInterval(fetchTickets, 5000)
    return () => clearInterval(interval)
  }, [])
  const [expandedTicket, setExpandedTicket] = useState<string | null>(null)

  const ticketsByStatus = useMemo(() => {
    const grouped: Record<TicketStatus, Ticket[]> = {
      'open': [],
      'reopened': [],
      'assigned': [],
      'in-progress': [],
      'waiting-external': [],
      'resolved': [],
      'closed': [],
    }

    tickets.forEach(ticket => {
      grouped[ticket.status].push(ticket)
    })

    return grouped
  }, [tickets])

  const handleStatusChange = (ticketId: string, newStatus: TicketStatus) => {
    updateTicket(ticketId, { status: newStatus })
    setExpandedTicket(null)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {STATUSES.map(status => (
        <LazyTicketColumn
          key={status}
          status={status}
          label={statusLabels[status]}
          tickets={ticketsByStatus[status]}
          expandedTicket={expandedTicket}
          setExpandedTicket={setExpandedTicket}
          onStatusChange={handleStatusChange}
          allStatuses={STATUSES}
          statusLabels={statusLabels}
        />
      ))}
    </div>
  )
}
