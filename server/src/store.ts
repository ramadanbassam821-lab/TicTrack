
import { Ticket, CommonIssue, TicketStatus, Priority, Department, StudentYear, IssueCategory } from "./types";

class Store {
    tickets: Ticket[] = [];
    commonIssues: CommonIssue[] = [];

    constructor() {
        this.seed();
    }

    seed() {
        // Seed Common Issues
        this.commonIssues = [
            {
                id: "wifi-001",
                issue: "Wi-Fi Not Connecting",
                category: "software",
                createdAt: 1700000000000,
                fixSteps: [
                    "Check if Wi-Fi is enabled on your device",
                    "Restart your Wi-Fi adapter (turn off and on)",
                    "Forget the network and reconnect",
                    "Update network drivers from Device Manager",
                    "Reset network settings: Run 'ipconfig /release' and 'ipconfig /renew' in Command Prompt"
                ]
            },
            {
                id: "power-001",
                issue: "Laptop Won't Turn On",
                category: "hardware",
                createdAt: 1700000000001,
                fixSteps: [
                    "Check if the power adapter is properly connected",
                    "Try a different power outlet",
                    "Remove the battery (if removable) and try powering on with adapter only",
                    "Hold the power button for 30 seconds to reset power"
                ]
            },
            {
                id: "display-001",
                issue: "Screen Stays Black",
                category: "hardware",
                createdAt: 1700000000002,
                fixSteps: [
                    "Check if the device is actually on (listen for fan sounds)",
                    "Try connecting to an external monitor",
                    "Adjust screen brightness",
                    "Restart the device"
                ]
            }
        ];

        // Seed Tickets
        const now = new Date();

        this.tickets = [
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
                hostName: "LAPTOP-H8K9L2",
                issueDescription: "Laptop won't turn on, screen stays black - URGENT REPAIR NEEDED",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "open",
                createdAt: new Date(now.getTime() - 30 * 60000).toISOString(),
                updatedAt: new Date(now.getTime() - 30 * 60000).toISOString(),
                priority: "critical",
                isExternal: true,
                tags: ["Blue Screen", "No charging", "URGENT"]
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
                hostName: "DELL-5420",
                issueDescription: "Wi-Fi not connecting to network despite multiple attempts",
                issueType: "network",
                issueCategory: "network",
                status: "in-progress",
                createdAt: new Date(now.getTime() - 5 * 3600000).toISOString(),
                updatedAt: new Date(now.getTime() - 1 * 3600000).toISOString(),
                priority: "high",
                isExternal: false,
                assignedEngineer: "Eng: Youssef",
                tags: ["Slow Wi-Fi", "Network"]
            },
            {
                id: "TKT-003",
                studentId: "STU-003",
                studentName: "Michael Ross",
                studentEmail: "michael.ross@school.edu",
                department: "IT",
                year: "junior",
                classYear: "Junior 3",
                instructorName: "Eng: Yara",
                deviceType: "Pro Laptop",
                deviceMacAddress: "CC:DD:EE:FF:11:22",
                issueDescription: "Cannot install development environment, permissions error",
                issueType: "software",
                issueCategory: "software",
                status: "resolved",
                createdAt: new Date(now.getTime() - 3 * 86400000).toISOString(),
                updatedAt: new Date(now.getTime() - 2 * 3600000).toISOString(),
                resolvedAt: new Date(now.getTime() - 2 * 3600000).toISOString(),
                priority: "medium",
                isExternal: false,
                assignedEngineer: "Eng: Alaa(M)",
                tags: ["App Crashing", "Software Install"]
            },
            {
                id: "TKT-004",
                studentId: "STU-004",
                studentName: "Emma Davis",
                studentEmail: "emma.davis@school.edu",
                department: "IS",
                year: "senior",
                classYear: "Senior 2",
                instructorName: "Eng: Rawan",
                deviceType: "Lenovo ThinkPad",
                deviceMacAddress: "DD:EE:FF:11:22:33",
                issueDescription: "Motherboard failure - requires replacement",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "waiting-external",
                createdAt: new Date(now.getTime() - 7 * 86400000).toISOString(),
                updatedAt: new Date(now.getTime() - 5 * 86400000).toISOString(),
                priority: "critical",
                isExternal: true,
                assignedEngineer: "Eng: Fadi",
                externalTrackingNumber: "EXT-2024-0001",
                tags: ["Broken Keyboard", "Hardware Failure"]
            },
            {
                id: "TKT-005",
                studentId: "STU-005",
                studentName: "James Wilson",
                studentEmail: "james.wilson@school.edu",
                department: "CS",
                year: "wheeler",
                classYear: "Wheeler 1",
                instructorName: "Eng: Mai",
                deviceType: "HP ProBook",
                deviceMacAddress: "EE:FF:11:22:33:44",
                issueDescription: "Battery draining very fast even after replacement",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "reopened",
                createdAt: new Date(now.getTime() - 10 * 86400000).toISOString(),
                updatedAt: new Date(now.getTime() - 10 * 60000).toISOString(),
                reopenedAt: new Date(now.getTime() - 10 * 60000).toISOString(),
                priority: "high",
                isExternal: false,
                assignedEngineer: "Eng: Mostafa",
                tags: ["Overheating", "No charging"]
            },
            {
                id: "TKT-006",
                studentId: "STU-006",
                studentName: "Olivia Martinez",
                studentEmail: "olivia.martinez@school.edu",
                department: "IT",
                year: "junior",
                classYear: "Junior 1",
                instructorName: "Ahmed Kamil",
                deviceType: "Dell Inspiron",
                deviceMacAddress: "FF:11:22:33:44:55",
                issueDescription: "Cracked screen needs replacement",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "closed",
                createdAt: new Date(now.getTime() - 14 * 86400000).toISOString(),
                updatedAt: new Date(now.getTime() - 12 * 86400000).toISOString(),
                resolvedAt: new Date(now.getTime() - 13 * 86400000).toISOString(),
                priority: "medium",
                isExternal: false,
                assignedEngineer: "Eng: Aya",
                tags: ["Black Screen", "Display"]
            },
            {
                id: "TKT-007",
                studentId: "STU-007",
                studentName: "Noah Anderson",
                studentEmail: "noah.anderson@school.edu",
                department: "IS",
                year: "senior",
                classYear: "Senior 3",
                instructorName: "Sayed",
                deviceType: "Asus VivoBook",
                deviceMacAddress: "11:33:55:77:99:BB",
                issueDescription: "Touchpad not responding, can only use external mouse",
                issueType: "hardware",
                issueCategory: "hardware",
                status: "open",
                createdAt: new Date(now.getTime() - 5 * 60000).toISOString(),
                updatedAt: new Date(now.getTime() - 5 * 60000).toISOString(),
                priority: "low",
                isExternal: false,
                tags: ["Input Device"]
            },
            {
                id: "TKT-008",
                studentId: "STU-008",
                studentName: "Sophia Lee",
                studentEmail: "sophia.lee@school.edu",
                department: "CS",
                year: "wheeler",
                classYear: "Wheeler 3",
                instructorName: "Eng: Sarah",
                deviceType: "MacBook Pro",
                deviceMacAddress: "22:44:66:88:AA:CC",
                issueDescription: "Microsoft Office suite crashing frequently during use",
                issueType: "software",
                issueCategory: "software",
                status: "open",
                createdAt: new Date(now.getTime() - 2 * 3600000).toISOString(),
                updatedAt: new Date(now.getTime() - 2 * 3600000).toISOString(),
                priority: "medium",
                isExternal: false,
                tags: ["App Crashing", "Microsoft Office"]
            }
        ];
    }

    // Helper to generate Incremental IDs: TKT-001, TKT-002...
    getNextTicketId(): string {
        const lastTicket = this.tickets
            .filter(t => t.id.startsWith("TKT-"))
            .sort((a, b) => {
                const numA = parseInt(a.id.replace("TKT-", ""));
                const numB = parseInt(b.id.replace("TKT-", ""));
                return numB - numA;
            })[0];

        let nextId = 1;
        if (lastTicket) {
            const lastNum = parseInt(lastTicket.id.replace("TKT-", ""));
            if (!isNaN(lastNum)) {
                nextId = lastNum + 1;
            }
        }

        return `TKT-${nextId.toString().padStart(3, "0")}`;
    }

    addTicket(ticket: Omit<Ticket, "id" | "createdAt" | "updatedAt">): Ticket {
        const newTicket: Ticket = {
            ...ticket,
            id: this.getNextTicketId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            tags: ticket.tags || []
        };
        this.tickets.push(newTicket);
        return newTicket;
    }
}

export const store = new Store();
