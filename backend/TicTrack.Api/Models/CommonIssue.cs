using System;
using System.Collections.Generic;

namespace TicTrack.Api.Models
{
    public class CommonIssue
    {
        public string Id { get; set; } = string.Empty;
        public string Issue { get; set; } = string.Empty;
        public List<string> FixSteps { get; set; } = new List<string>();
        public IssueCategory Category { get; set; }
        public long CreatedAt { get; set; } = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds();
    }
}
