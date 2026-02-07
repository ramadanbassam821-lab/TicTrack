import type { Ticket } from "./types"
import { showNotification } from "./notification"

let mockTickets: Ticket[] = []
let globalTags: string[] = []

// Use stable timestamps to avoid SSR/CSR hydration mismatches.
const DEFAULT_CREATED_AT = new Date("2024-11-14T00:00:00Z")
const ONE_HOUR_MS = 60 * 60 * 1000
const ONE_DAY_MS = 24 * 60 * 60 * 1000

const DEFAULT_TAGS = [
  "Slow Wi-Fi",
  "Blue Screen",
  "App Crashing",
  "Black Screen",
  "Broken Keyboard",
  "Audio Issues",
  "Overheating",
  "No charging",
  "Virus/Malware",
  "Login Loop"
]

const initializeData = () => {
  if (typeof window === "undefined") {
    return
  }

  // Initialize Tickets
  const storedTickets = localStorage.getItem("tickets")
  if (storedTickets) {
    try {
      const parsed = JSON.parse(storedTickets)
      mockTickets = parsed.map((t: any) => ({
        ...t,
        createdAt: new Date(t.createdAt),
        updatedAt: new Date(t.updatedAt),
      }))
    } catch (e) {
      console.error("Error parsing stored tickets:", e)
    }
  } else {
    // Default mock data only if no localStorage
    mockTickets = [
      {
        id: "TKT-001",
        studentId: "STU-001",
        studentName: "Alex Johnson",
        studentEmail: "alex.johnson@school.edu",
        department: "IS",
        year: "senior",
        classYear: "Senior 1",
        instructorName: "Mr. Smith",
        deviceType: "HP Zbook G3",
        deviceMacAddress: "AA:BB:CC:DD:EE:FF",
        issueDescription: "Laptop won't turn on, screen stays black",
        issueType: "hardware",
        issueCategory: "hardware",
        status: "in-progress",
        createdAt: new Date(DEFAULT_CREATED_AT.getTime() - ONE_HOUR_MS),
        updatedAt: new Date("2024-11-13T00:00:00Z"),
        priority: "high",
        isExternal: true,
      },
      {
        id: "TKT-002",
        studentId: "STU-005",
        studentName: "Sarah Connor",
        studentEmail: "sarah.connor@school.edu",
        department: "CS",
        year: "junior",
        classYear: "Junior 2",
        instructorName: "Eng: Yara",
        deviceType: "Dell Latitude",
        deviceMacAddress: "11:22:33:44:55:66",
        issueDescription: "Spilled coffee, keyboard sticky",
        issueType: "hardware",
        issueCategory: "hardware",
        status: "waiting-external",
        createdAt: new Date(DEFAULT_CREATED_AT.getTime() - ONE_DAY_MS),
        updatedAt: new Date(),
        priority: "medium",
        isExternal: true,
        approvalStatus: "pending",
        externalRepairCompany: "Dell Official Support",
        externalTrackingNumber: "EXT-882939"
      },
      {
        id: "TKT-002",
        studentId: "STU-002",
        studentName: "Sarah Chen",
        studentEmail: "sarah.chen@school.edu",
        department: "CS",
        year: "wheeler",
        classYear: "Wheeler 2",
        instructorName: "Ms. Johnson",
        deviceType: "Dell Latitude",
        deviceMacAddress: "11:22:33:44:55:66",
        issueDescription: "Wi-Fi not connecting to network",
        issueType: "software",
        issueCategory: "software",
        status: "in-progress",
        createdAt: new Date("2024-11-13T00:00:00Z"),
        updatedAt: new Date("2024-11-14T00:00:00Z"),
        priority: "medium",
        isExternal: false,
      }
    ]
    saveTickets()
  }

  mockTickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  // Initialize Tags
  const storedTags = localStorage.getItem("globalTags")
  if (storedTags) {
    try {
      globalTags = JSON.parse(storedTags)
    } catch (e) {
      console.error("Error parsing stored tags:", e)
      globalTags = [...DEFAULT_TAGS]
    }
  } else {
    globalTags = [...DEFAULT_TAGS]
    saveTags()
  }
}

const saveTickets = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("tickets", JSON.stringify(mockTickets))
  }
}

const saveTags = () => {
  if (typeof window !== "undefined") {
    localStorage.setItem("globalTags", JSON.stringify(globalTags))
  }
}

export function getTickets(): Ticket[] {
  if (typeof window === "undefined") return []
  initializeData()
  return [...mockTickets]
}

export function getTicketById(id: string): Ticket | undefined {
  if (typeof window === "undefined") return undefined
  initializeData()
  return mockTickets.find((ticket) => ticket.id === id)
}

export function getStudentTickets(studentId: string): Ticket[] {
  if (typeof window === "undefined") return []
  initializeData()
  return mockTickets.filter((ticket) => ticket.studentId === studentId)
}

export function updateTicket(id: string, updates: Partial<Ticket>): Ticket | undefined {
  initializeData()
  const index = mockTickets.findIndex((ticket) => ticket.id === id)
  if (index === -1) return undefined

  let finalUpdates = { ...updates }

  // Status Change Logic
  if (updates.status === "waiting-external") {
    // If moving to waiting-external, ensure we have an approval status
    if (!mockTickets[index].approvalStatus && !finalUpdates.approvalStatus) {
      finalUpdates.approvalStatus = "pending"
    }

    // Auto-generate Unique Tracking Number if missing
    if (!mockTickets[index].externalTrackingNumber && !finalUpdates.externalTrackingNumber) {
      const timestamp = Date.now().toString(36).toUpperCase().slice(-4)
      const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0')
      finalUpdates.externalTrackingNumber = `EXT-${timestamp}${random}`
    }
  }

  // Handle Reopened Status
  if (updates.status === "reopened") {
    finalUpdates.reopenedAt = new Date()
  }

  mockTickets[index] = {
    ...mockTickets[index],
    ...finalUpdates,
    updatedAt: new Date(),
  }
  saveTickets()
  return mockTickets[index]
}

export function createTicket(ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt">): Ticket {
  initializeData()
  const newTicket: Ticket = {
    ...ticket,
    id: `TKT-${String(mockTickets.length + 1).padStart(3, "0")}`,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  mockTickets.push(newTicket)
  saveTickets()

  if (typeof window !== "undefined") {
    try {
      showNotification("New Support Ticket", `${newTicket.studentName} submitted a ${newTicket.issueCategory} issue`)
    } catch (e) {
      console.log("Notification error:", e)
    }
  }

  return newTicket
}

export function getTags(): string[] {
  if (typeof window === "undefined") return []
  initializeData()
  return [...globalTags]
}

export function addTag(tag: string) {
  initializeData()
  const trimmed = tag.trim()
  if (trimmed && !globalTags.includes(trimmed)) {
    globalTags = [trimmed, ...globalTags]
    saveTags()
  }
}

export function getAllUniqueTags(): string[] {
  if (typeof window === "undefined") return []
  initializeData()
  const tagSet = new Set<string>()
  mockTickets.forEach(ticket => {
    if (ticket.tags && Array.isArray(ticket.tags)) {
      ticket.tags.forEach(tag => {
        if (tag && tag.trim()) {
          tagSet.add(tag.trim())
        }
      })
    }
  })
  return Array.from(tagSet).sort()
}
