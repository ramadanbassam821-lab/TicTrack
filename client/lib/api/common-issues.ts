import type { CommonIssue } from "@/components/student/common-issues"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5286/api"

export async function getCommonIssues(): Promise<CommonIssue[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/commonissues`)
        if (!response.ok) throw new Error("Failed to fetch common issues")
        const data = await response.json()
        return data.sort((a: any, b: any) => b.createdAt - a.createdAt)
    } catch (error) {
        console.error("Error fetching common issues:", error)
        return []
    }
}

export async function addCommonIssue(issue: CommonIssue): Promise<void> {
    await fetch(`${API_BASE_URL}/commonissues`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(issue),
    })
}

export async function deleteCommonIssueById(id: string): Promise<void> {
    await fetch(`${API_BASE_URL}/commonissues/${id}`, {
        method: "DELETE",
    })
}

export async function updateCommonIssueById(id: string, updatedIssue: CommonIssue): Promise<void> {
    await fetch(`${API_BASE_URL}/commonissues/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedIssue),
    })
}
