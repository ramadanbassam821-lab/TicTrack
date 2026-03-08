using System;
using System.Collections.Generic;

namespace TicTrack.Api.Models
{
    public enum Department
    {
        [System.Text.Json.Serialization.JsonPropertyName("IS")]
        IS,
        [System.Text.Json.Serialization.JsonPropertyName("CS")]
        CS,
        [System.Text.Json.Serialization.JsonPropertyName("IT")]
        IT
    }

    public enum TicketStatus
    {
        Open,
        Assigned,
        InProgress,
        WaitingExternal,
        Resolved,
        Closed,
        Reopened
    }

    public enum IssueCategory
    {
        Software,
        Hardware,
        Network,
        Other
    }

    public enum Priority
    {
        Low,
        Medium,
        High,
        Critical
    }

    public enum StudentYear
    {
        Senior,
        Wheeler,
        Junior
    }

    public enum ApprovalStatus
    {
        Pending,
        Approved,
        Rejected
    }

    public class Ticket
    {
        public string Id { get; set; } = string.Empty;
        public string StudentId { get; set; } = string.Empty;
        public string StudentName { get; set; } = string.Empty;
        public string StudentEmail { get; set; } = string.Empty;
        public Department Department { get; set; }
        public StudentYear Year { get; set; }
        public string ClassYear { get; set; } = string.Empty;
        public string InstructorName { get; set; } = string.Empty;
        public string DeviceType { get; set; } = string.Empty;
        public string? DeviceIpAddress { get; set; }
        public string DeviceMacAddress { get; set; } = string.Empty;
        public string? HostName { get; set; }
        public string IssueDescription { get; set; } = string.Empty;
        public IssueCategory IssueType { get; set; }
        public IssueCategory IssueCategory { get; set; }
        public List<string> Tags { get; set; } = new List<string>();
        public TicketStatus Status { get; set; } = TicketStatus.Open;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? ReopenedAt { get; set; }
        public DateTime? ResolvedAt { get; set; }
        public string? EstimatedRepairTime { get; set; }
        public Priority? Priority { get; set; }
        public string? Notes { get; set; }
        public string? InternalNotes { get; set; }
        public bool IsExternal { get; set; }
        public string? ExternalRepairCompany { get; set; }
        public string? ExternalTrackingNumber { get; set; }
        public ApprovalStatus? ApprovalStatus { get; set; }
        public string? RejectionReason { get; set; }
        public decimal? RepairCost { get; set; }
        public string? AssignedEngineer { get; set; }
        public ReportFile? ReportFile { get; set; }
    }

    public class ReportFile
    {
        public string Name { get; set; } = string.Empty;
        public string Data { get; set; } = string.Empty;
        public DateTime UploadedAt { get; set; }
    }
}
