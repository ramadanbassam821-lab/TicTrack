namespace TicTrack.Api.Models
{
    public class DashboardStats
    {
        public int TotalTickets { get; set; }
        public Dictionary<string, int> ByStatus { get; set; } = new Dictionary<string, int>();
        public Dictionary<string, int> ByPriority { get; set; } = new Dictionary<string, int>();
        public Dictionary<string, int> ByCategory { get; set; } = new Dictionary<string, int>();
        public int OverdueCount { get; set; }
        public string AverageResolutionTime { get; set; } = "0";
        public int TodayCount { get; set; }
        public int ThisWeekCount { get; set; }
    }
}
