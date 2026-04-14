namespace TicTrack.Api.Models
{
    public class BulkUpdateRequest
    {
        public List<string> TicketIds { get; set; } = new List<string>();
        public string? Status { get; set; }
        public string? AssignedEngineer { get; set; }
        public string? Priority { get; set; }
    }
}
