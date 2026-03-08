using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TicTrack.Api.Data;
using TicTrack.Api.Models;

namespace TicTrack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly TicketDbContext _context;
        private const int OVERDUE_THRESHOLD_MINUTES = 15;

        // In-memory cache for dashboard stats
        private static DashboardStats? _cachedStats;
        private static DateTime? _lastCacheTime;
        private const int CacheDurationSeconds = 30;

        public AnalyticsController(TicketDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Get comprehensive dashboard statistics for IT overview (cached for 30 seconds)
        /// </summary>
        [HttpGet("dashboard")]
        public async Task<ActionResult<DashboardStats>> GetDashboardStats()
        {
            // Return cached stats if fresh (< 30 seconds old)
            if (_cachedStats != null && _lastCacheTime.HasValue 
                && (DateTime.UtcNow - _lastCacheTime.Value).TotalSeconds < CacheDurationSeconds)
            {
                Response.Headers.Add("X-Cache", "HIT");
                return Ok(_cachedStats);
            }

            Response.Headers.Add("X-Cache", "MISS");

            var tickets = await _context.Tickets.ToListAsync();
            var now = DateTime.UtcNow;

            // Calculate overdue tickets (open/reopened for more than 15 minutes)
            var overdueCount = tickets.Count(t =>
            {
                if (t.Status != TicketStatus.Open && t.Status != TicketStatus.Reopened)
                    return false;

                var startTime = t.Status == TicketStatus.Reopened && t.ReopenedAt.HasValue
                    ? t.ReopenedAt.Value
                    : t.CreatedAt;

                return (now - startTime).TotalMinutes > OVERDUE_THRESHOLD_MINUTES;
            });

            // Calculate average resolution time for resolved tickets
            var resolvedTickets = tickets.Where(t => t.Status == TicketStatus.Resolved && t.ResolvedAt.HasValue).ToList();
            var avgResolutionTime = "0";
            if (resolvedTickets.Any())
            {
                var totalMinutes = resolvedTickets.Average(t => (t.ResolvedAt!.Value - t.CreatedAt).TotalMinutes);
                if (totalMinutes < 60)
                    avgResolutionTime = $"{totalMinutes:F1} min";
                else
                    avgResolutionTime = $"{(totalMinutes / 60):F1} hrs";
            }

            // Today's and this week's tickets
            var today = now.Date;
            var weekStart = today.AddDays(-(int)today.DayOfWeek);

            var stats = new DashboardStats
            {
                TotalTickets = tickets.Count,
                ByStatus = new Dictionary<string, int>
                {
                    ["open"] = tickets.Count(t => t.Status == TicketStatus.Open),
                    ["reopened"] = tickets.Count(t => t.Status == TicketStatus.Reopened),
                    ["in-progress"] = tickets.Count(t => t.Status == TicketStatus.InProgress),
                    ["waiting-external"] = tickets.Count(t => t.Status == TicketStatus.WaitingExternal),
                    ["resolved"] = tickets.Count(t => t.Status == TicketStatus.Resolved),
                    ["closed"] = tickets.Count(t => t.Status == TicketStatus.Closed)
                },
                ByPriority = new Dictionary<string, int>
                {
                    ["low"] = tickets.Count(t => t.Priority == Priority.Low),
                    ["medium"] = tickets.Count(t => t.Priority == Priority.Medium),
                    ["high"] = tickets.Count(t => t.Priority == Priority.High),
                    ["critical"] = tickets.Count(t => t.Priority == Priority.Critical)
                },
                ByCategory = new Dictionary<string, int>
                {
                    ["software"] = tickets.Count(t => t.IssueCategory == IssueCategory.Software),
                    ["hardware"] = tickets.Count(t => t.IssueCategory == IssueCategory.Hardware),
                    ["network"] = tickets.Count(t => t.IssueCategory == IssueCategory.Network),
                    ["other"] = tickets.Count(t => t.IssueCategory == IssueCategory.Other)
                },
                OverdueCount = overdueCount,
                AverageResolutionTime = avgResolutionTime,
                TodayCount = tickets.Count(t => t.CreatedAt.Date == today),
                ThisWeekCount = tickets.Count(t => t.CreatedAt >= weekStart)
            };

            // Update cache
            _cachedStats = stats;
            _lastCacheTime = DateTime.UtcNow;

            return Ok(stats);
        }

        /// <summary>
        /// Get time-series data for ticket trends
        /// </summary>
        [HttpGet("trends")]
        public async Task<ActionResult<object>> GetTrends([FromQuery] int days = 7)
        {
            var cutoffDate = DateTime.UtcNow.AddDays(-days);
            var tickets = await _context.Tickets
                .Where(t => t.CreatedAt >= cutoffDate)
                .ToListAsync();

            var dailyCounts = tickets
                .GroupBy(t => t.CreatedAt.Date)
                .Select(g => new { Date = g.Key, Count = g.Count() })
                .OrderBy(x => x.Date)
                .ToList();

            return Ok(dailyCounts);
        }
    }
}
