using Microsoft.EntityFrameworkCore;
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
            
            // Configure model if needed
            modelBuilder.Entity<Ticket>(entity =>
            {
                entity.Property(t => t.Id).ValueGeneratedNever();
                entity.OwnsOne(t => t.ReportFile);
            });
        }
    }
}
