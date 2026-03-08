
import { Hono } from "hono";
import { store } from "../store";
import { CommonIssue } from "../types";

const commonIssuesApp = new Hono();

// GET /api/commonissues
commonIssuesApp.get("/", (c) => {
    return c.json(store.commonIssues);
});

// GET /api/commonissues/:id
commonIssuesApp.get("/:id", (c) => {
    const id = c.req.param("id");
    const issue = store.commonIssues.find(i => i.id === id);
    if (!issue) return c.notFound();
    return c.json(issue);
});

// POST /api/commonissues
commonIssuesApp.post("/", async (c) => {
    const body = await c.req.json();
    const newIssue: CommonIssue = {
        ...body,
        id: body.id || `issue-${Date.now()}`, // Fallback ID
        createdAt: Date.now()
    };
    store.commonIssues.push(newIssue);
    return c.json(newIssue, 201);
});

export default commonIssuesApp;
