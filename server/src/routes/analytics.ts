
import { Hono } from "hono";
import { store } from "../store";
import { DashboardStats } from "../types";

const analyticsApp = new Hono();

// Cache state
let cachedStats: DashboardStats | null = null;
let lastCacheTime: number = 0;
const CACHE_DURATION_MS = 30000; // 30 seconds

analyticsApp.get("/dashboard", (c) => {
    const now = Date.now();

    if (cachedStats && (now - lastCacheTime < CACHE_DURATION_MS)) {
        c.header("X-Cache", "HIT");
        return c.json(cachedStats);
    }

    // Calculate Stats
    const tickets = store.tickets;
    const totalTickets = tickets.length;
    const openTickets = tickets.filter(t => t.status === "open").length;
    const inProgressTickets = tickets.filter(t => t.status === "in-progress").length;
    const resolvedTickets = tickets.filter(t => t.status === "resolved" || t.status === "closed").length;

    const byStatus: Record<string, number> = {};
    tickets.forEach(t => {
        byStatus[t.status] = (byStatus[t.status] || 0) + 1;
    });

    const OVERDUE_THRESHOLD = 15 * 60 * 1000;
    const nowMs = Date.now();
    const overdueCount = tickets.filter(t => {
        const startTime = (t.status === "reopened" && t.reopenedAt)
          ? new Date(t.reopenedAt).getTime()
          : new Date(t.createdAt).getTime();
        return (nowMs - startTime > OVERDUE_THRESHOLD) && (t.status === "open" || t.status === "reopened");
    }).length;

    // Avg Resolution Time
    const resolvedWithTimes = tickets.filter(t => t.resolvedAt && t.createdAt);
    const totalResolutionTimeMs = resolvedWithTimes.reduce((acc, t) => {
        const start = new Date(t.createdAt).getTime();
        const end = new Date(t.resolvedAt!).getTime();
        return acc + (end - start);
    }, 0);

    const avgResolutionTimeHours = resolvedWithTimes.length > 0
        ? (totalResolutionTimeMs / resolvedWithTimes.length) / (1000 * 60 * 60)
        : 0;

    // Tickets Per Department
    const ticketsPerDepartment: Record<string, number> = {};
    tickets.forEach(t => {
        const dept = t.department || "Unknown";
        ticketsPerDepartment[dept] = (ticketsPerDepartment[dept] || 0) + 1;
    });

    // Tickets Per Type
    const ticketsPerType: Record<string, number> = {};
    tickets.forEach(t => {
        const type = t.issueCategory || "Other"; // Use Category to match C# logic
        ticketsPerType[type] = (ticketsPerType[type] || 0) + 1;
    });

    // Recent Activity (Simulated from sorted tickets)
    const recentActivity = tickets
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
        .slice(0, 5)
        .map(t => ({
            id: "LOG-" + t.id, // Fake Log ID
            ticketId: t.id,
            studentName: t.studentName,
            action: `Ticket ${t.status}`, // Simple mapping
            timestamp: t.updatedAt
        }));

    const stats: DashboardStats = {
        totalTickets,
        openTickets,
        inProgressTickets,
        resolvedTickets,
        avgResolutionTimeHours: parseFloat(avgResolutionTimeHours.toFixed(1)),
        ticketsPerDepartment,
        ticketsPerType,
        recentActivity,
        byStatus,
        overdueCount
    };

    cachedStats = stats;
    lastCacheTime = now;

    c.header("X-Cache", "MISS");
    return c.json(stats);
});

export default analyticsApp;
