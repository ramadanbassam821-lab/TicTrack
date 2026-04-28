
import { Hono } from "hono";
import { store } from "../store";
import { Ticket } from "../types";

const ticketsApp = new Hono();

// GET /api/tickets
ticketsApp.get("/", (c) => {
    const page = parseInt(c.req.query("page") || "1");
    const pageSize = parseInt(c.req.query("pageSize") || "100");

    const skip = (page - 1) * pageSize;

    // Sort by CreatedAt Descending
    const sortedTickets = [...store.tickets].sort((a, b) => {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

    const paginatedTickets = sortedTickets.slice(skip, skip + pageSize);
    const totalCount = store.tickets.length;
    const totalPages = Math.ceil(totalCount / pageSize);

    c.header("X-Total-Count", totalCount.toString());
    c.header("X-Page", page.toString());
    c.header("X-Page-Size", pageSize.toString());
    c.header("X-Total-Pages", totalPages.toString());

    return c.json(paginatedTickets);
});

// GET /api/tickets/tags
ticketsApp.get("/tags", (c) => {
    const allTags = new Set<string>();
    store.tickets.forEach(ticket => {
        ticket.tags?.forEach(tag => allTags.add(tag));
    });
    return c.json(Array.from(allTags).sort());
});

// GET /api/tickets/:id
ticketsApp.get("/:id", (c) => {
    const id = c.req.param("id");
    const ticket = store.tickets.find(t => t.id === id);
    if (!ticket) return c.notFound();
    return c.json(ticket);
});

// POST /api/tickets
ticketsApp.post("/", async (c) => {
    const body = await c.req.json();

    // Basic validation could be added here (Zod)

    const newTicket: any = {
        ...body,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: "open", // Default
        tags: body.tags || []
    };

    // Use store helper to generate ID and add
    // Note: store.addTicket handles ID generation if we used it, 
    // but here we are manually constructing part of it. 
    // Let's use the store helper for cleaner logic.

    // We need to cast body to Omit<Ticket, ...>
    // Ideally use Zod to parse/validate

    // Simplified manual add to store to use the store's ID logic
    // store.tickets.push(...) -- wait, logic is in store.ts

    // Let's refactor to use store.addTicket if possible, or replicate logic.
    // Current store method expects specific object.
    // Let's just generate ID here to be safe and explicit or use store.getNextTicketId()

    const nextId = store.getNextTicketId();
    newTicket.id = nextId;

    if (!newTicket.studentName) newTicket.studentName = "Unknown"; // Default?

    store.tickets.push(newTicket);

    return c.json(newTicket, 201);
});

// PATCH /api/tickets/:id — partial update (only fields present in the body are changed)
ticketsApp.patch("/:id", async (c) => {
    const id = c.req.param("id");
    const body = await c.req.json();

    const index = store.tickets.findIndex(t => t.id === id);
    if (index === -1) return c.notFound();

    const existingTicket = store.tickets[index];

    const updatedTicket = {
        ...existingTicket,
        ...body,
        updatedAt: new Date().toISOString()
    };

    // Auto-set timestamp fields on status transitions
    if (body.status === "resolved" && existingTicket.status !== "resolved") {
        updatedTicket.resolvedAt = new Date().toISOString();
    }
    if (body.status === "reopened" && existingTicket.status !== "reopened") {
        updatedTicket.reopenedAt = new Date().toISOString();
    }
    if (body.status === "waiting-external" && !updatedTicket.externalTrackingNumber) {
        const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
        updatedTicket.externalTrackingNumber = `EXT-${dateStr}-${id.replace("TKT-", "")}`;
    }

    store.tickets[index] = updatedTicket;

    return c.json(updatedTicket);
});

// PUT /api/tickets/:id
ticketsApp.put("/:id", async (c) => {
    const id = c.req.param("id");
    const body = await c.req.json();

    const index = store.tickets.findIndex(t => t.id === id);
    if (index === -1) return c.notFound();

    const existingTicket = store.tickets[index];

    // Logic from C# controller
    const updatedTicket = {
        ...existingTicket,
        ...body,
        updatedAt: new Date().toISOString()
    };

    // Status change logic
    if (body.status === "resolved" && existingTicket.status !== "resolved") {
        updatedTicket.resolvedAt = new Date().toISOString();
    }

    if (body.status === "reopened" && existingTicket.status !== "reopened") {
        updatedTicket.reopenedAt = new Date().toISOString();
    }

    if (body.status === "waiting-external" && !updatedTicket.externalTrackingNumber) {
        const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
        updatedTicket.externalTrackingNumber = `EXT-${dateStr}-${id.replace("TKT-", "")}`;
    }

    store.tickets[index] = updatedTicket;

    return c.json(updatedTicket); // C# returned NoContent, strict REST might return 204 or updated resource. Frontend handles both usually? C# returned NoContent. Node often returns JSON.
});

export default ticketsApp;
