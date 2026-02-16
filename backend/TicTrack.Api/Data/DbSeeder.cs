using System;
using System.Collections.Generic;
using System.Linq;
using TicTrack.Api.Data;
using TicTrack.Api.Models;

namespace TicTrack.Api.Data
{
    public static class DbSeeder
    {
        public static void Seed(TicketDbContext context)
        {
            if (context.Tickets.Any() || context.CommonIssues.Any())
            {
                return; // DB has been seeded
            }

            // Seed Common Issues
            var commonIssues = new List<CommonIssue>
            {
                new CommonIssue
                {
                    Id = "wifi-001",
                    Issue = "Wi-Fi Not Connecting",
                    Category = IssueCategory.Software,
                    CreatedAt = 1700000000000,
                    FixSteps = new List<string>
                    {
                        "Check if Wi-Fi is enabled on your device",
                        "Restart your Wi-Fi adapter (turn off and on)",
                        "Forget the network and reconnect",
                        "Update network drivers from Device Manager",
                        "Reset network settings: Run 'ipconfig /release' and 'ipconfig /renew' in Command Prompt"
                    }
                },
                new CommonIssue
                {
                    Id = "power-001",
                    Issue = "Laptop Won't Turn On",
                    Category = IssueCategory.Hardware,
                    CreatedAt = 1700000000001,
                    FixSteps = new List<string>
                    {
                        "Check if the power adapter is properly connected",
                        "Try a different power outlet",
                        "Remove the battery (if removable) and try powering on with adapter only",
                        "Hold the power button for 30 seconds to reset power"
                    }
                },
                new CommonIssue
                {
                    Id = "display-001",
                    Issue = "Screen Stays Black",
                    Category = IssueCategory.Hardware,
                    CreatedAt = 1700000000002,
                    FixSteps = new List<string>
                    {
                        "Check if the device is actually on (listen for fan sounds)",
                        "Try connecting to an external monitor",
                        "Adjust screen brightness",
                        "Restart the device"
                    }
                }
            };

            context.CommonIssues.AddRange(commonIssues);

            // Seed Tickets with diverse scenarios for IT Dashboard testing
            var tickets = new List<Ticket>
            {
                // OVERDUE TICKET - Open for more than 15 minutes
                new Ticket
                {
                    Id = "TKT-001",
                    StudentId = "STU-001",
                    StudentName = "Alex Johnson",
                    StudentEmail = "alex.johnson@school.edu",
                    Department = Department.IS,
                    Year = StudentYear.Senior,
                    ClassYear = "Senior 1",
                    InstructorName = "Mr. Smith",
                    DeviceType = "HP Zbook G3",
                    DeviceMacAddress = "AA:BB:CC:DD:EE:FF",
                    HostName = "LAPTOP-H8K9L2",
                    IssueDescription = "Laptop won't turn on, screen stays black - URGENT REPAIR NEEDED",
                    IssueType = IssueCategory.Hardware,
                    IssueCategory = IssueCategory.Hardware,
                    Status = TicketStatus.Open,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-30), // Overdue
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-30),
                    Priority = Priority.Critical,
                    IsExternal = true,
                    Tags = new List<string> { "Blue Screen", "No charging", "URGENT" }
                },
                
                // IN PROGRESS - Assigned to engineer
                new Ticket
                {
                    Id = "TKT-002",
                    StudentId = "STU-002",
                    StudentName = "Sarah Chen",
                    StudentEmail = "sarah.chen@school.edu",
                    Department = Department.CS,
                    Year = StudentYear.Wheeler,
                    ClassYear = "Wheeler 2",
                    InstructorName = "Ms. Johnson",
                    DeviceType = "Dell Latitude",
                    DeviceMacAddress = "11:22:33:44:55:66",
                    HostName = "DELL-5420",
                    IssueDescription = "Wi-Fi not connecting to network despite multiple attempts",
                    IssueType = IssueCategory.Network,
                    IssueCategory = IssueCategory.Network,
                    Status = TicketStatus.InProgress,
                    CreatedAt = DateTime.UtcNow.AddHours(-5),
                    UpdatedAt = DateTime.UtcNow.AddHours(-1),
                    Priority = Priority.High,
                    IsExternal = false,
                    AssignedEngineer = "Eng: Youssef",
                    Tags = new List<string> { "Slow Wi-Fi", "Network" }
                },
                
                // RESOLVED - Ready for pickup
                new Ticket
                {
                    Id = "TKT-003",
                    StudentId = "STU-003",
                    StudentName = "Michael Ross",
                    StudentEmail = "michael.ross@school.edu",
                    Department = Department.IT,
                    Year = StudentYear.Junior,
                    ClassYear = "Junior 3",
                    InstructorName = "Eng: Yara",
                    DeviceType = "Pro Laptop",
                    DeviceMacAddress = "CC:DD:EE:FF:11:22",
                    IssueDescription = "Cannot install development environment, permissions error",
                    IssueType = IssueCategory.Software,
                    IssueCategory = IssueCategory.Software,
                    Status = TicketStatus.Resolved,
                    CreatedAt = DateTime.UtcNow.AddDays(-3),
                    UpdatedAt = DateTime.UtcNow.AddHours(-2),
                    ResolvedAt = DateTime.UtcNow.AddHours(-2),
                    Priority = Priority.Medium,
                    IsExternal = false,
                    AssignedEngineer = "Eng: Alaa(M)",
                    Tags = new List<string> { "App Crashing", "Software Install" }
                },
                
                // WAITING EXTERNAL - Sent to manufacturer
                new Ticket
                {
                    Id = "TKT-004",
                    StudentId = "STU-004",
                    StudentName = "Emma Davis",
                    StudentEmail = "emma.davis@school.edu",
                    Department = Department.IS,
                    Year = StudentYear.Senior,
                    ClassYear = "Senior 2",
                    InstructorName = "Eng: Rawan",
                    DeviceType = "Lenovo ThinkPad",
                    DeviceMacAddress = "DD:EE:FF:11:22:33",
                    IssueDescription = "Motherboard failure - requires replacement",
                    IssueType = IssueCategory.Hardware,
                    IssueCategory = IssueCategory.Hardware,
                    Status = TicketStatus.WaitingExternal,
                    CreatedAt = DateTime.UtcNow.AddDays(-7),
                    UpdatedAt = DateTime.UtcNow.AddDays(-5),
                    Priority = Priority.Critical,
                    IsExternal = true,
                    AssignedEngineer = "Eng: Fadi",
                    ExternalTrackingNumber = "EXT-2024-0001",
                    Tags = new List<string> { "Broken Keyboard", "Hardware Failure" }
                },
                
                // REOPENED - Previously resolved but issue persists
                new Ticket
                {
                    Id = "TKT-005",
                    StudentId = "STU-005",
                    StudentName = "James Wilson",
                    StudentEmail = "james.wilson@school.edu",
                    Department = Department.CS,
                    Year = StudentYear.Wheeler,
                    ClassYear = "Wheeler 1",
                    InstructorName = "Eng: Mai",
                    DeviceType = "HP ProBook",
                    DeviceMacAddress = "EE:FF:11:22:33:44",
                    IssueDescription = "Battery draining very fast even after replacement",
                    IssueType = IssueCategory.Hardware,
                    IssueCategory = IssueCategory.Hardware,
                    Status = TicketStatus.Reopened,
                    CreatedAt = DateTime.UtcNow.AddDays(-10),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-10),
                    ReopenedAt = DateTime.UtcNow.AddMinutes(-10),
                    Priority = Priority.High,
                    IsExternal = false,
                    AssignedEngineer = "Eng: Mostafa",
                    Tags = new List<string> { "Overheating", "No charging" }
                },
                
                // CLOSED - Completed
                new Ticket
                {
                    Id = "TKT-006",
                    StudentId = "STU-006",
                    StudentName = "Olivia Martinez",
                    StudentEmail = "olivia.martinez@school.edu",
                    Department = Department.IT,
                    Year = StudentYear.Junior,
                    ClassYear = "Junior 1",
                    InstructorName = "Ahmed Kamil",
                    DeviceType = "Dell Inspiron",
                    DeviceMacAddress = "FF:11:22:33:44:55",
                    IssueDescription = "Cracked screen needs replacement",
                    IssueType = IssueCategory.Hardware,
                    IssueCategory = IssueCategory.Hardware,
                    Status = TicketStatus.Closed,
                    CreatedAt = DateTime.UtcNow.AddDays(-14),
                    UpdatedAt = DateTime.UtcNow.AddDays(-12),
                    ResolvedAt = DateTime.UtcNow.AddDays(-13),
                    Priority = Priority.Medium,
                    IsExternal = false,
                    AssignedEngineer = "Eng: Aya",
                    Tags = new List<string> { "Black Screen", "Display" }
                },
                
                // NEW TICKET - Just submitted
                new Ticket
                {
                    Id = "TKT-007",
                    StudentId = "STU-007",
                    StudentName = "Noah Anderson",
                    StudentEmail = "noah.anderson@school.edu",
                    Department = Department.IS,
                    Year = StudentYear.Senior,
                    ClassYear = "Senior 3",
                    InstructorName = "Sayed",
                    DeviceType = "Asus VivoBook",
                    DeviceMacAddress = "11:33:55:77:99:BB",
                    IssueDescription = "Touchpad not responding, can only use external mouse",
                    IssueType = IssueCategory.Hardware,
                    IssueCategory = IssueCategory.Hardware,
                    Status = TicketStatus.Open,
                    CreatedAt = DateTime.UtcNow.AddMinutes(-5),
                    UpdatedAt = DateTime.UtcNow.AddMinutes(-5),
                    Priority = Priority.Low,
                    IsExternal = false,
                    Tags = new List<string> { "Input Device" }
                },
                
                // MEDIUM PRIORITY - Software Issue
                new Ticket
                {
                    Id = "TKT-008",
                    StudentId = "STU-008",
                    StudentName = "Sophia Lee",
                    StudentEmail = "sophia.lee@school.edu",
                    Department = Department.CS,
                    Year = StudentYear.Wheeler,
                    ClassYear = "Wheeler 3",
                    InstructorName = "Eng: Sarah",
                    DeviceType = "MacBook Pro",
                    DeviceMacAddress = "22:44:66:88:AA:CC",
                    IssueDescription = "Microsoft Office suite crashing frequently during use",
                    IssueType = IssueCategory.Software,
                    IssueCategory = IssueCategory.Software,
                    Status = TicketStatus.Open,
                    CreatedAt = DateTime.UtcNow.AddHours(-2),
                    UpdatedAt = DateTime.UtcNow.AddHours(-2),
                    Priority = Priority.Medium,
                    IsExternal = false,
                    Tags = new List<string> { "App Crashing", "Microsoft Office" }
                }
            };

            context.Tickets.AddRange(tickets);
            context.SaveChanges();
        }
    }
}
