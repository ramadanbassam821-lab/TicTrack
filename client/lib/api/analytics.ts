const API_BASE_URL = "http://localhost:5287/api/analytics"

export async function getDashboardStats() {
    const response = await fetch(`${API_BASE_URL}/dashboard`)
    if (!response.ok) throw new Error("Failed to fetch dashboard stats")
    return await response.json()
}

export async function getTrends(days = 7) {
    const response = await fetch(`${API_BASE_URL}/trends?days=${days}`)
    if (!response.ok) throw new Error("Failed to fetch trends")
    return await response.json()
}
