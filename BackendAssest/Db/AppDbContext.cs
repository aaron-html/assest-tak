using BackendAssest.Models;
using Microsoft.EntityFrameworkCore;

namespace BackendAssest.Db
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();
        public DbSet<Client> Clients => Set<Client>();
        public DbSet<Contact> Contacts => Set<Contact>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<User>(entity =>
            {
                entity.ToTable("users");
                entity.HasKey(u => u.UserId);

                entity.Property(u => u.UserId)
                    .HasColumnName("user_id");

                entity.Property(u => u.UserName)
                    .HasColumnName("user_name")
                    .HasMaxLength(50)
                    .IsRequired();

                entity.Property(u => u.FirstName)
                    .HasColumnName("first_name")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(u => u.LastName)
                    .HasColumnName("last_name")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(u => u.Email)
                    .HasColumnName("email")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(u => u.Password)
                    .HasColumnName("password")
                    .IsRequired();

                entity.Property(u => u.CreatedAt)
                    .HasColumnName("created_at");
            });

            modelBuilder.Entity<Client>(entity =>
            {
                entity.ToTable("clients");
                entity.HasKey(c => c.ClientId);

                entity.Property(c => c.ClientId)
                    .HasColumnName("client_id");

                entity.Property(c => c.FullName)
                    .HasColumnName("full_name")
                    .HasMaxLength(150)
                    .IsRequired();

                entity.Property(c => c.Adress)
                    .HasColumnName("adress")
                    .HasMaxLength(200)
                    .IsRequired();

                entity.Property(c => c.Country)
                    .HasColumnName("country")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(c => c.Dpi)
                    .HasColumnName("dpi")
                    .HasMaxLength(13)
                    .IsRequired();

                entity.Property(c => c.Email)
                    .HasColumnName("email")
                    .HasMaxLength(100);

                entity.Property(c => c.Phone)
                    .HasColumnName("phone")
                    .HasMaxLength(15);

                entity.Property(c => c.CreatedAt)
                    .HasColumnName("created_at");

            });

            modelBuilder.Entity<Contact>(entity =>
            {
                entity.ToTable("contacts");
                entity.HasKey(c => c.ContactId);

                entity.Property(c => c.ContactId)
                    .HasColumnName("contact_id");

                entity.Property(c => c.ClientId)
                    .HasColumnName("client_id")
                    .IsRequired();

                entity.Property(u => u.FirstName)
                    .HasColumnName("first_name")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(u => u.LastName)
                    .HasColumnName("last_name")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(c => c.Country)
                    .HasColumnName("country")
                    .HasMaxLength(100)
                    .IsRequired();

                entity.Property(c => c.Dpi)
                    .HasColumnName("dpi")
                    .HasMaxLength(13)
                    .IsRequired();

                entity.Property(c => c.Email)
                    .HasColumnName("email")
                    .HasMaxLength(100);

                entity.Property(c => c.Phone)
                    .HasColumnName("phone")
                    .HasMaxLength(15);

                entity.Property(c => c.CreatedAt)
                    .HasColumnName("created_at");

                entity.HasOne(c => c.Client)
                    .WithMany(cl => cl.Contacts)
                    .HasForeignKey(c => c.ClientId)
                    .HasConstraintName("FK_contacts_client");
            });
        }
    }
}
