
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";

import ticketsApp from "./routes/tickets";
import analyticsApp from "./routes/analytics";
import commonIssuesApp from "./routes/common-issues";

const app = new Hono();

// Middleware
app.use("*", logger());
app.use("*", cors({
    origin: "*", // Allow all for development
    allowMethods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization", "X-Total-Count", "X-Page", "X-Page-Size", "X-Total-Pages", "X-Cache"],
    exposeHeaders: ["X-Total-Count", "X-Page", "X-Page-Size", "X-Total-Pages", "X-Cache"]
}));

// Routes
// Note: .NET API prefix is usually /api/[controller]
app.route("/api/tickets", ticketsApp);
app.route("/api/analytics", analyticsApp); // analytics route in .NET is logic in controller? 
// .NET Controller: AnalyticsController -> [Route("api/[controller]")] -> /api/analytics
app.route("/api/commonissues", commonIssuesApp);

// Health check
app.get("/", (c) => c.text("TicTrack Node.js Backend Running 🚀"));

const port = 5287; // Different from .NET (5286)
console.log(`Server is running on port ${port}`);

serve({
    fetch: app.fetch,
    port
});
