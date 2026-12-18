using System.Linq;
using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using TicTrack.Api.Models;

namespace TicTrack.Api.Data
{
    public class TicketDbContext : DbContext
    {
        public TicketDbContext(DbContextOptions<TicketDbContext> options) : base(options)
        {
        }

        public DbSet<Ticket> Tickets { get; set; } = null!;
        public DbSet<CommonIssue> CommonIssues { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            
            var listComparer = new ValueComparer<List<string>>(
                (c1, c2) => (c1 == null ? new List<string>() : c1).SequenceEqual(c2 == null ? new List<string>() : c2),
                c => c == null ? 0 : c.Aggregate(0, (a, v) => HashCode.Combine(a, v == null ? 0 : v.GetHashCode())),
                c => c == null ? new List<string>() : c.ToList());

            modelBuilder.Entity<Ticket>(entity =>
            {
                entity.Property(t => t.Id).ValueGeneratedNever();
                entity.Property(t => t.RepairCost).HasPrecision(18, 2);
                entity.OwnsOne(t => t.ReportFile);

                var tagsProperty = entity.Property(t => t.Tags);
                tagsProperty.HasConversion(
                    v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
                    v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null) ?? new List<string>());
                tagsProperty.Metadata.SetValueComparer(listComparer);
                tagsProperty.HasColumnType("nvarchar(max)");
            });

            modelBuilder.Entity<CommonIssue>(entity =>
            {
                var fixStepsProperty = entity.Property(c => c.FixSteps);
                fixStepsProperty.HasConversion(
                    v => JsonSerializer.Serialize(v, (JsonSerializerOptions?)null),
                    v => JsonSerializer.Deserialize<List<string>>(v, (JsonSerializerOptions?)null) ?? new List<string>());
                fixStepsProperty.Metadata.SetValueComparer(listComparer);
                fixStepsProperty.HasColumnType("nvarchar(max)");
            });
        }
    }
}
