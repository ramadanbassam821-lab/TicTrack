using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TicTrack.Api.Data;
using TicTrack.Api.Models;

namespace TicTrack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TicketsController : ControllerBase
    {
        private readonly TicketDbContext _context;

        public TicketsController(TicketDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Ticket>>> GetTickets(
            [FromQuery] int page = 1,
            [FromQuery] int pageSize = 100)
        {
            // Validate pagination parameters
            if (page < 1) page = 1;
            if (pageSize < 1 || pageSize > 100) pageSize = 100;

            var skip = (page - 1) * pageSize;
            
            var tickets = await _context.Tickets
                .OrderByDescending(t => t.CreatedAt)
                .Skip(skip)
                .Take(pageSize)
                .ToListAsync();

            var totalCount = await _context.Tickets.CountAsync();

            // Add pagination headers for client consumption
            Response.Headers["X-Total-Count"] = totalCount.ToString();
            Response.Headers["X-Page"] = page.ToString();
            Response.Headers["X-Page-Size"] = pageSize.ToString();
            Response.Headers["X-Total-Pages"] = Math.Ceiling((double)totalCount / pageSize).ToString();

            return Ok(tickets);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Ticket>> GetTicket(string id)
        {
            var ticket = await _context.Tickets.FindAsync(id);

            if (ticket == null)
            {
                return NotFound();
            }

            return ticket;
        }

        [HttpPost]
        public async Task<ActionResult<Ticket>> PostTicket(Ticket ticket)
        {
            if (string.IsNullOrEmpty(ticket.Id))
            {
                // Generate incremental ID (TKT-001, TKT-002, etc.)
                // Note: In a real DB, this should be handled by a sequence or atomic counter
                lock (_context) 
                {
                    var lastTicket = _context.Tickets
                        .AsEnumerable() // Client-side evaluation for custom parsing
                        .Where(t => t.Id.StartsWith("TKT-"))
                        .OrderByDescending(t => 
                        {
                            if (int.TryParse(t.Id.Replace("TKT-", ""), out int idNum))
                                return idNum;
                            return 0;
                        })
                        .FirstOrDefault();

                    int nextId = 1;
                    if (lastTicket != null && int.TryParse(lastTicket.Id.Replace("TKT-", ""), out int lastId))
                    {
                        nextId = lastId + 1;
                    }

                    ticket.Id = $"TKT-{nextId:D3}";
                }
            }
            
            ticket.CreatedAt = DateTime.UtcNow;
            ticket.UpdatedAt = DateTime.UtcNow;
            
            _context.Tickets.Add(ticket);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetTicket), new { id = ticket.Id }, ticket);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutTicket(string id, Ticket ticket)
        {
            if (id != ticket.Id)
            {
                return BadRequest("Ticket ID mismatch");
            }

            var existingTicket = await _context.Tickets.FindAsync(id);
            if (existingTicket == null)
            {
                return NotFound();
            }

            // Always update the updated timestamp
            ticket.UpdatedAt = DateTime.UtcNow;

            // Set ResolvedAt when status changes to Resolved
            if (ticket.Status == TicketStatus.Resolved && existingTicket.Status != TicketStatus.Resolved)
            {
                ticket.ResolvedAt = DateTime.UtcNow;
            }

            // Set ReopenedAt when status changes to Reopened
            if (ticket.Status == TicketStatus.Reopened && existingTicket.Status != TicketStatus.Reopened)
            {
                ticket.ReopenedAt = DateTime.UtcNow;
            }

            // Auto-generate external tracking number if status is WaitingExternal and none exists
            if (ticket.Status == TicketStatus.WaitingExternal && string.IsNullOrEmpty(ticket.ExternalTrackingNumber))
            {
                ticket.ExternalTrackingNumber = $"EXT-{DateTime.UtcNow:yyyyMMdd}-{id.Substring(4)}";
            }

            // Update the existing ticket with new values
            _context.Entry(existingTicket).CurrentValues.SetValues(ticket);

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TicketExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTicket(string id)
        {
            var ticket = await _context.Tickets.FindAsync(id);
            if (ticket == null)
            {
                return NotFound();
            }

            _context.Tickets.Remove(ticket);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool TicketExists(string id)
        {
            return _context.Tickets.Any(e => e.Id == id);
        }

        /// <summary>
        /// Partial update for specific ticket properties (e.g., approval status, cost)
        /// </summary>
        [HttpPatch("{id}")]
        public async Task<IActionResult> PatchTicket(string id, [FromBody] IDictionary<string, object> updates)
        {
            var ticket = await _context.Tickets.FindAsync(id);
            if (ticket == null)
            {
                return NotFound();
            }

            foreach (var update in updates)
            {
                var propertyName = update.Key;
                var propertyValue = update.Value?.ToString();

                if (propertyName.ToLower() == "status")
                {
                    // Normalize "in-progress" to "InProgress" and "waiting-external" to "WaitingExternal"
                    if (propertyValue == null) continue;

                    var normalizedValue = propertyValue.Replace("-", "");
                    if (Enum.TryParse<TicketStatus>(normalizedValue, true, out var status))
                        ticket.Status = status;
                    continue;
                }

                switch (propertyName.ToLower())
                {
                    case "priority":
                        if (Enum.TryParse<Priority>(propertyValue, true, out var priority))
                            ticket.Priority = priority;
                        break;
                    case "approvalstatus":
                        if (Enum.TryParse<ApprovalStatus>(propertyValue, true, out var approval))
                            ticket.ApprovalStatus = approval;
                        break;
                    case "repaircost":
                        if (decimal.TryParse(propertyValue, out var cost))
                            ticket.RepairCost = cost;
                        break;
                    case "rejectionreason":
                        ticket.RejectionReason = propertyValue;
                        break;
                    case "notes":
                        ticket.Notes = propertyValue;
                        break;
                    case "internalnotes":
                        ticket.InternalNotes = propertyValue;
                        break;
                    case "estimatedrepairtime":
                        ticket.EstimatedRepairTime = propertyValue;
                        break;
                    case "isexternal":
                        if (bool.TryParse(propertyValue, out var isExt))
                            ticket.IsExternal = isExt;
                        break;
                    case "externalrepaircompany":
                        ticket.ExternalRepairCompany = propertyValue;
                        break;
                    case "externaltrackingnumber":
                        ticket.ExternalTrackingNumber = propertyValue;
                        break;
                    case "reportfile":
                        // Minimal handling for ReportFile if sent as raw JSON string 
                        // In a real app, this might need a more complex object mapping
                        break;
                    case "assignedengineer":
                        ticket.AssignedEngineer = propertyValue;
                        break;
                }
            }

            ticket.UpdatedAt = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return Ok(ticket);
        }

        /// <summary>
        /// Bulk update multiple tickets at once
        /// </summary>
        [HttpPatch("bulk-update")]
        public async Task<IActionResult> BulkUpdateTickets([FromBody] BulkUpdateRequest request)
        {
            if (request.TicketIds == null || !request.TicketIds.Any())
            {
                return BadRequest("No ticket IDs provided");
            }

            var tickets = await _context.Tickets
                .Where(t => request.TicketIds.Contains(t.Id))
                .ToListAsync();

            if (!tickets.Any())
            {
                return NotFound("No tickets found with the provided IDs");
            }

            foreach (var ticket in tickets)
            {
                if (!string.IsNullOrEmpty(request.Status))
                {
                    if (Enum.TryParse<TicketStatus>(request.Status, true, out var status))
                    {
                        ticket.Status = status;
                    }
                }

                if (!string.IsNullOrEmpty(request.AssignedEngineer))
                {
                    ticket.AssignedEngineer = request.AssignedEngineer;
                }

                if (!string.IsNullOrEmpty(request.Priority))
                {
                    if (Enum.TryParse<Priority>(request.Priority, true, out var priority))
                    {
                        ticket.Priority = priority;
                    }
                }

                ticket.UpdatedAt = DateTime.UtcNow;
            }

            await _context.SaveChangesAsync();

            return Ok(new { UpdatedCount = tickets.Count, TicketIds = tickets.Select(t => t.Id) });
        }

        /// <summary>
        /// Get all unique tags across all tickets
        /// </summary>
        [HttpGet("tags")]
        public ActionResult<IEnumerable<string>> GetAllTags()
        {
            // Use HashSet for O(1) lookups and automatic de-duplication
            var allTagsSet = new HashSet<string>();

            // Enumerate tickets synchronously (better for In-Memory DB)
            foreach (var ticket in _context.Tickets)
            {
                foreach (var tag in ticket.Tags)
                {
                    allTagsSet.Add(tag);
                }
            }

            return Ok(allTagsSet.OrderBy(t => t).ToList());
        }

        /// <summary>
        /// Add a tag to a specific ticket
        /// </summary>
        [HttpPost("{id}/tags")]
        public async Task<IActionResult> AddTag(string id, [FromBody] string tag)
        {
            var ticket = await _context.Tickets.FindAsync(id);
            if (ticket == null)
            {
                return NotFound();
            }

            if (string.IsNullOrWhiteSpace(tag))
            {
                return BadRequest("Tag cannot be empty");
            }

            if (!ticket.Tags.Contains(tag))
            {
                ticket.Tags.Add(tag);
                ticket.UpdatedAt = DateTime.UtcNow;
                await _context.SaveChangesAsync();
            }

            return Ok(ticket);
        }

        /// <summary>
        /// Filter tickets by multiple criteria
        /// </summary>
        [HttpGet("filter")]
        public async Task<ActionResult<IEnumerable<Ticket>>> FilterTickets(
            [FromQuery] string? status,
            [FromQuery] string? priority,
            [FromQuery] string? category,
            [FromQuery] DateTime? from,
            [FromQuery] DateTime? to,
            [FromQuery] string? tag)
        {
            var query = _context.Tickets.AsQueryable();

            if (!string.IsNullOrEmpty(status))
            {
                if (Enum.TryParse<TicketStatus>(status, true, out var statusEnum))
                {
                    query = query.Where(t => t.Status == statusEnum);
                }
            }

            if (!string.IsNullOrEmpty(priority))
            {
                if (Enum.TryParse<Priority>(priority, true, out var priorityEnum))
                {
                    query = query.Where(t => t.Priority == priorityEnum);
                }
            }

            if (!string.IsNullOrEmpty(category))
            {
                if (Enum.TryParse<IssueCategory>(category, true, out var categoryEnum))
                {
                    query = query.Where(t => t.IssueCategory == categoryEnum);
                }
            }

            if (from.HasValue)
            {
                query = query.Where(t => t.CreatedAt >= from.Value);
            }

            if (to.HasValue)
            {
                query = query.Where(t => t.CreatedAt <= to.Value);
            }

            if (!string.IsNullOrEmpty(tag))
            {
                query = query.Where(t => t.Tags.Contains(tag));
            }

            var results = await query.ToListAsync();
            return Ok(results);
        }

        /// <summary>
        /// Export tickets to CSV or JSON format
        /// </summary>
        [HttpGet("export")]
        public async Task<IActionResult> ExportTickets([FromQuery] string format = "json")
        {
            var tickets = await _context.Tickets.ToListAsync();

            if (format.ToLower() == "csv")
            {
                var csv = new System.Text.StringBuilder();
                csv.AppendLine("ID,StudentName,StudentEmail,Status,Priority,Category,CreatedAt,AssignedEngineer");

                foreach (var ticket in tickets)
                {
                    csv.AppendLine($"{ticket.Id},{ticket.StudentName},{ticket.StudentEmail},{ticket.Status},{ticket.Priority},{ticket.IssueCategory},{ticket.CreatedAt:yyyy-MM-dd HH:mm},{ticket.AssignedEngineer ?? "Unassigned"}");
                }

                return File(System.Text.Encoding.UTF8.GetBytes(csv.ToString()), "text/csv", $"tickets_export_{DateTime.UtcNow:yyyyMMdd_HHmmss}.csv");
            }

            // Default to JSON
            return Ok(tickets);
        }
    }
}
