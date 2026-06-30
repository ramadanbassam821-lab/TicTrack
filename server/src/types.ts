
export type Department = "IS" | "CS" | "IT";
export type TicketStatus = "open" | "assigned" | "in-progress" | "waiting-external" | "resolved" | "closed" | "reopened";
export type IssueCategory = "software" | "hardware" | "network" | "other";
export type Priority = "low" | "medium" | "high" | "critical";
export type StudentYear = "senior" | "wheeler" | "junior";
export type ApprovalStatus = "pending" | "approved" | "rejected";

export interface Ticket {
    id: string;
    studentId: string;
    studentName: string;
    studentEmail: string;
    department: Department;
    year: StudentYear;
    classYear: string;
    instructorName: string;
    deviceType: string;
    deviceIpAddress?: string;
    deviceMacAddress: string;
    hostName?: string;
    issueDescription: string;
    issueType: IssueCategory;
    issueCategory: IssueCategory;
    tags: string[];
    status: TicketStatus;
    createdAt: string; // ISO string to match .NET API JSON response
    updatedAt: string;
    reopenedAt?: string;
    resolvedAt?: string;
    estimatedRepairTime?: string;
    priority?: Priority;
    notes?: string;
    internalNotes?: string;

    isExternal: boolean;
    externalRepairCompany?: string;
    externalTrackingNumber?: string;
    approvalStatus?: ApprovalStatus;
    rejectionReason?: string;
    repairCost?: number;
    assignedEngineer?: string;

    reportFile?: {
        name: string;
        data: string;
        uploadedAt: string;
    };
}

export interface CommonIssue {
    id: string;
    issue: string;
    category: IssueCategory;
    fixSteps: string[];
    createdAt: number; // Keep as number to match C# logic if needed, but ISO string is safer for JSON. C# typically serializes DateTime as ISO by default unless configured otherwise. The seeder used long, but API response usually formats it. Let's use number to match DbSeeder literal logic for now, or string if that's what frontend expects. 
    // Frontend likely expects whatever the current API sends.
    // The C# CommonIssuesController uses generic JSON serialization.
}

export interface DashboardStats {
    totalTickets: number;
    openTickets: number;
    inProgressTickets: number;
    resolvedTickets: number;
    avgResolutionTimeHours: number;
    ticketsPerDepartment: Record<string, number>;
    ticketsPerType: Record<string, number>;
    recentActivity: ActivityLog[];
    byStatus: Record<string, number>;
    overdueCount: number;
}

export interface ActivityLog {
    id: string;
    ticketId: string;
    studentName: string;
    action: string;
    timestamp: string;
}
