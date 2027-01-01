using Matchi.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace Matchi.Infrastructure.Persistence.Configurations;

public sealed class AuditLogConfiguration : IEntityTypeConfiguration<AuditLog>
{
    public void Configure(EntityTypeBuilder<AuditLog> builder)
    {
        builder.ToTable("AuditLogs");

        builder.HasKey(x => x.Id).HasName("PK_AuditLogs");
        builder.Property(x => x.Id).ValueGeneratedOnAdd();

        builder.Property(x => x.ActorUserId);

        builder.Property(x => x.Action)
            .IsRequired()
            .HasMaxLength(80);

        builder.Property(x => x.EntityType)
            .IsRequired()
            .HasMaxLength(120);

        builder.Property(x => x.EntityId);

        builder.Property(x => x.BeforeJson)
            .HasColumnType("nvarchar(max)");

        builder.Property(x => x.AfterJson)
            .HasColumnType("nvarchar(max)");

        builder.Property(x => x.IpAddress)
            .HasMaxLength(64);

        builder.Property(x => x.UserAgent)
            .HasMaxLength(512);

        builder.Property(x => x.CorrelationId)
            .HasMaxLength(100);

        builder.Property(x => x.CreatedAtUtc)
            .IsRequired()
            .HasColumnType("datetime2")
            .HasDefaultValueSql("SYSUTCDATETIME()");

        // Deliberately no FK to Users: audit history must survive user deletion.
        builder.HasIndex(x => x.CreatedAtUtc)
            .HasDatabaseName("IX_AuditLogs_CreatedAtUtc");

        builder.HasIndex(x => new { x.EntityType, x.EntityId, x.CreatedAtUtc })
            .HasDatabaseName("IX_AuditLogs_Entity_CreatedAtUtc");

        builder.HasIndex(x => new { x.ActorUserId, x.CreatedAtUtc })
            .HasDatabaseName("IX_AuditLogs_Actor_CreatedAtUtc");
    }
}
