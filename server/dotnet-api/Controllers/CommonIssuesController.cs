using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TicTrack.Api.Data;
using TicTrack.Api.Models;

namespace TicTrack.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CommonIssuesController : ControllerBase
    {
        private readonly TicketDbContext _context;

        public CommonIssuesController(TicketDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CommonIssue>>> GetCommonIssues()
        {
            return await _context.CommonIssues.ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CommonIssue>> GetCommonIssue(string id)
        {
            var issue = await _context.CommonIssues.FindAsync(id);

            if (issue == null)
            {
                return NotFound();
            }

            return issue;
        }

        [HttpPost]
        public async Task<ActionResult<CommonIssue>> PostCommonIssue(CommonIssue issue)
        {
            if (string.IsNullOrEmpty(issue.Id))
            {
                issue.Id = Guid.NewGuid().ToString();
            }
            
            issue.CreatedAt = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
            
            _context.CommonIssues.Add(issue);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetCommonIssue), new { id = issue.Id }, issue);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutCommonIssue(string id, CommonIssue issue)
        {
            if (id != issue.Id)
            {
                return BadRequest();
            }

            _context.Entry(issue).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!CommonIssueExists(id))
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
        public async Task<IActionResult> DeleteCommonIssue(string id)
        {
            var issue = await _context.CommonIssues.FindAsync(id);
            if (issue == null)
            {
                return NotFound();
            }

            _context.CommonIssues.Remove(issue);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool CommonIssueExists(string id)
        {
            return _context.CommonIssues.Any(e => e.Id == id);
        }
    }
}
