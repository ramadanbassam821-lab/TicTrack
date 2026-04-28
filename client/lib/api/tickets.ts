import type { Ticket } from "../types"
import { showNotification } from "../notification"

const API_BASE_URL = "http://localhost:5287/api"

export async function getTickets(): Promise<Ticket[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/tickets`)
        if (!response.ok) throw new Error("Failed to fetch tickets")
        const data = await response.json()
        return data.map((t: any) => ({
            ...t,
            createdAt: new Date(t.createdAt),
            updatedAt: new Date(t.updatedAt),
            reopenedAt: t.reopenedAt ? new Date(t.reopenedAt) : undefined,
        }))
    } catch (error) {
        console.error("Error fetching tickets:", error)
        return []
    }
}

export async function getTicketById(id: string): Promise<Ticket | undefined> {
    try {
        const response = await fetch(`${API_BASE_URL}/tickets/${id}`)
        if (!response.ok) return undefined
        const t = await response.json()
        return {
            ...t,
            createdAt: new Date(t.createdAt),
            updatedAt: new Date(t.updatedAt),
            reopenedAt: t.reopenedAt ? new Date(t.reopenedAt) : undefined,
        }
    } catch (error) {
        console.error(`Error fetching ticket ${id}:`, error)
        return undefined
    }
}

export async function getStudentTickets(studentId: string): Promise<Ticket[]> {
    const allTickets = await getTickets()
    return allTickets.filter((ticket) => ticket.studentId === studentId)
}

/**
 * Updates a ticket. Uses PATCH if possible for cleaner integration.
 */
export async function updateTicket(id: string, updates: Partial<Ticket>): Promise<Ticket | undefined> {
    try {
        // Serialize updates as a plain string-keyed dictionary for the backend PATCH endpoint
        const payload: Record<string, unknown> = {}
        for (const [key, value] of Object.entries(updates)) {
            if (value !== undefined) {
                payload[key] = value
            }
        }

        const response = await fetch(`${API_BASE_URL}/tickets/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        })

        if (!response.ok) {
            // Fallback to PUT if PATCH fails
            const currentTicket = await getTicketById(id)
            if (!currentTicket) return undefined

            const putResponse = await fetch(`${API_BASE_URL}/tickets/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...currentTicket, ...updates }),
            })
            if (!putResponse.ok) throw new Error("Failed to update ticket")
        }

        return await getTicketById(id)
    } catch (error) {
        console.error(`Error updating ticket ${id}:`, error)
        return undefined
    }
}

export async function createTicket(ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt">): Promise<Ticket> {
    const response = await fetch(`${API_BASE_URL}/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticket),
    })

    if (!response.ok) throw new Error("Failed to create ticket")
    const newTicket = await response.json()

    if (typeof window !== "undefined") {
        try {
            showNotification("New Support Ticket", `${newTicket.studentName} submitted a ${newTicket.issueCategory} issue`)
        } catch (e) {
            console.log("Notification error:", e)
        }
    }

    return {
        ...newTicket,
        createdAt: new Date(newTicket.createdAt),
        updatedAt: new Date(newTicket.updatedAt),
    }
}

export async function deleteTicket(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/tickets/${id}`, {
        method: "DELETE",
    })
}
