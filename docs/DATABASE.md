# DATABASE — Schema Design Document
# Project: DevBlog Platform

**Version:** 1.0
**Date:** 2026-03-05
**Database:** SQL Server / PostgreSQL

---

## 1. Entity Relationship Diagram (ERD)

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│    Users     │       │    Posts     │       │  Categories  │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ Id (PK)      │──┐    │ Id (PK)      │──┐    │ Id (PK)      │
│ Username     │  │    │ Title        │  │    │ Name         │
│ Email        │  │    │ Slug         │  │    │ Slug         │
│ PasswordHash │  │    │ Content      │  │    │ Description  │
│ Role         │  │    │ Excerpt      │  │    └──────────────┘
│ DisplayName  │  │    │ CoverImage   │       ▲
│ AvatarUrl    │  │    │ Status       │       │
│ IsVerified   │  │    │ ViewCount    │       │
│ IsActive     │  └───►│ AuthorId(FK) │       │ FK
│ CreatedAt    │       │ CategoryId   │───────┘
│ UpdatedAt    │       │ ReadTime     │
└──────┬───────┘       │ PublishedAt  │
       │               │ CreatedAt    │       ┌──────────────┐
       │               │ UpdatedAt    │       │     Tags     │
       │               │ DeletedAt    │       ├──────────────┤
       │               └──────┬───────┘       │ Id (PK)      │
       │                      │               │ Name         │
       │               ┌──────▼───────┐       │ Slug         │
       │               │  PostTags    │──────►└──────────────┘
       │               │  (Junction)  │
       │               │ PostId (FK)  │
       │               │ TagId (FK)   │
       │               └──────────────┘
       │
       │ 1:1
       │
┌──────▼───────┐       ┌──────────────┐
│  AgentProfiles│      │  Portfolios  │
├──────────────┤       ├──────────────┤
│ Id (PK)      │──────►│ Id (PK)      │
│ UserId (FK)  │       │ AgentId (FK) │
│ Bio          │       │ Title        │
│ HourlyRate   │       │ Description  │
│ Skills       │       │ ImageUrl     │
│ Availability │       │ ProjectUrl   │
│ Status       │       │ TechStack    │
│ ApprovedAt   │       │ CompletedAt  │
│ ApprovedBy   │       │ CreatedAt    │
│ CreatedAt    │       └──────────────┘
└──────────────┘

┌──────────────┐       ┌──────────────┐
│    Leads     │       │  RefreshTokens│
├──────────────┤       ├──────────────┤
│ Id (PK)      │       │ Id (PK)      │
│ AgentId (FK) │       │ UserId (FK)  │
│ ClientId(FK) │       │ Token        │
│ Subject      │       │ ExpiresAt    │
│ Message      │       │ IsRevoked    │
│ Budget       │       │ CreatedAt    │
│ Timeline     │       └──────────────┘
│ Status       │
│ CreatedAt    │
└──────────────┘
```

---

## 2. Table Definitions

### 2.1 Users

```sql
CREATE TABLE Users (
    Id          UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    Username    NVARCHAR(50)        NOT NULL UNIQUE,
    Email       NVARCHAR(255)       NOT NULL UNIQUE,
    PasswordHash NVARCHAR(255)      NOT NULL,
    Role        NVARCHAR(20)        NOT NULL DEFAULT 'Reader',
                                    -- Reader | Author | Agent | Admin
    DisplayName NVARCHAR(100)       NULL,
    AvatarUrl   NVARCHAR(500)       NULL,
    Bio         NVARCHAR(500)       NULL,
    IsEmailVerified BIT             NOT NULL DEFAULT 0,
    IsActive    BIT                 NOT NULL DEFAULT 1,
    FailedLoginAttempts INT         NOT NULL DEFAULT 0,
    LockedUntil DATETIME            NULL,
    CreatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

-- Index สำหรับ Query บ่อย
CREATE INDEX IX_Users_Email ON Users(Email);
CREATE INDEX IX_Users_Username ON Users(Username);
CREATE INDEX IX_Users_Role ON Users(Role);
```

**ตัวอย่างข้อมูล:**
```
Id: 550e8400-e29b-41d4-a716-446655440000
Username: johndoe
Email: john@example.com
Role: Author
IsEmailVerified: 1
IsActive: 1
```

---

### 2.2 EmailVerifications

```sql
CREATE TABLE EmailVerifications (
    Id          UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    UserId      UNIQUEIDENTIFIER    NOT NULL REFERENCES Users(Id),
    Token       NVARCHAR(255)       NOT NULL UNIQUE,
    ExpiresAt   DATETIME            NOT NULL,  -- CreatedAt + 24 hours
    IsUsed      BIT                 NOT NULL DEFAULT 0,
    CreatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE()
);
```

---

### 2.3 RefreshTokens

```sql
CREATE TABLE RefreshTokens (
    Id          UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    UserId      UNIQUEIDENTIFIER    NOT NULL REFERENCES Users(Id),
    Token       NVARCHAR(500)       NOT NULL UNIQUE,  -- Random 64-byte hex
    ExpiresAt   DATETIME            NOT NULL,          -- 7 days
    IsRevoked   BIT                 NOT NULL DEFAULT 0,
    CreatedByIp NVARCHAR(45)        NULL,              -- IPv4/IPv6
    CreatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

CREATE INDEX IX_RefreshTokens_UserId ON RefreshTokens(UserId);
CREATE INDEX IX_RefreshTokens_Token ON RefreshTokens(Token);
```

---

### 2.4 Categories

```sql
CREATE TABLE Categories (
    Id          INT                 PRIMARY KEY IDENTITY(1,1),
    Name        NVARCHAR(100)       NOT NULL UNIQUE,
    Slug        NVARCHAR(100)       NOT NULL UNIQUE,
    Description NVARCHAR(500)       NULL,
    IconUrl     NVARCHAR(500)       NULL,
    SortOrder   INT                 NOT NULL DEFAULT 0,
    IsActive    BIT                 NOT NULL DEFAULT 1,
    CreatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

-- Seed Data
INSERT INTO Categories (Name, Slug, SortOrder) VALUES
    ('C# & .NET',   'csharp-dotnet', 1),
    ('Next.js',     'nextjs',        2),
    ('Database',    'database',      3),
    ('DevOps',      'devops',        4),
    ('Career',      'career',        5),
    ('Freelance',   'freelance',     6);
```

---

### 2.5 Tags

```sql
CREATE TABLE Tags (
    Id          INT                 PRIMARY KEY IDENTITY(1,1),
    Name        NVARCHAR(50)        NOT NULL UNIQUE,
    Slug        NVARCHAR(50)        NOT NULL UNIQUE,
    CreatedAt   DATETIME            NOT NULL DEFAULT GETUTCDATE()
);
```

---

### 2.6 Posts

```sql
CREATE TABLE Posts (
    Id              UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    Title           NVARCHAR(255)       NOT NULL,
    Slug            NVARCHAR(255)       NOT NULL UNIQUE,
    Content         NVARCHAR(MAX)       NOT NULL,   -- MDX Content
    Excerpt         NVARCHAR(500)       NULL,        -- Short Summary
    CoverImageUrl   NVARCHAR(500)       NULL,
    Status          NVARCHAR(20)        NOT NULL DEFAULT 'Draft',
                                        -- Draft | PendingReview | Published | Rejected
    ViewCount       INT                 NOT NULL DEFAULT 0,
    ReadTimeMinutes INT                 NOT NULL DEFAULT 1,  -- Auto-calculated
    MetaTitle       NVARCHAR(255)       NULL,        -- SEO
    MetaDescription NVARCHAR(500)       NULL,        -- SEO
    AuthorId        UNIQUEIDENTIFIER    NOT NULL REFERENCES Users(Id),
    CategoryId      INT                 NOT NULL REFERENCES Categories(Id),
    PublishedAt     DATETIME            NULL,
    CreatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    DeletedAt       DATETIME            NULL        -- Soft Delete
);

CREATE INDEX IX_Posts_AuthorId ON Posts(AuthorId);
CREATE INDEX IX_Posts_Status ON Posts(Status);
CREATE INDEX IX_Posts_Slug ON Posts(Slug);
CREATE INDEX IX_Posts_CategoryId ON Posts(CategoryId);
CREATE INDEX IX_Posts_PublishedAt ON Posts(PublishedAt DESC);

-- Full-Text Search (Phase 2)
-- CREATE FULLTEXT INDEX ON Posts(Title, Content, Excerpt)
```

---

### 2.7 PostTags (Junction Table)

```sql
CREATE TABLE PostTags (
    PostId  UNIQUEIDENTIFIER    NOT NULL REFERENCES Posts(Id) ON DELETE CASCADE,
    TagId   INT                 NOT NULL REFERENCES Tags(Id),
    PRIMARY KEY (PostId, TagId)
);
```

---

### 2.8 AgentProfiles

```sql
CREATE TABLE AgentProfiles (
    Id              UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    UserId          UNIQUEIDENTIFIER    NOT NULL UNIQUE REFERENCES Users(Id),
    Headline        NVARCHAR(200)       NULL,   -- "Full-Stack Developer | C# & React"
    Bio             NVARCHAR(2000)      NULL,
    Skills          NVARCHAR(1000)      NULL,   -- JSON Array: ["C#","React","SQL"]
    HourlyRate      DECIMAL(10,2)       NULL,   -- อัตราต่อชั่วโมง (THB)
    MinBudget       DECIMAL(10,2)       NULL,   -- งบขั้นต่ำต่อโปรเจค
    Availability    NVARCHAR(20)        NOT NULL DEFAULT 'Available',
                                        -- Available | Busy | NotAvailable
    GithubUrl       NVARCHAR(500)       NULL,
    LinkedInUrl     NVARCHAR(500)       NULL,
    WebsiteUrl      NVARCHAR(500)       NULL,
    Status          NVARCHAR(20)        NOT NULL DEFAULT 'PendingApproval',
                                        -- PendingApproval | Active | Suspended | Rejected
    RejectionReason NVARCHAR(500)       NULL,
    ApprovedAt      DATETIME            NULL,
    ApprovedByUserId UNIQUEIDENTIFIER   NULL REFERENCES Users(Id),
    CreatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

CREATE INDEX IX_AgentProfiles_Status ON AgentProfiles(Status);
CREATE INDEX IX_AgentProfiles_Availability ON AgentProfiles(Availability);
```

---

### 2.9 Portfolios

```sql
CREATE TABLE Portfolios (
    Id              UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    AgentId         UNIQUEIDENTIFIER    NOT NULL REFERENCES AgentProfiles(Id),
    Title           NVARCHAR(200)       NOT NULL,
    Description     NVARCHAR(2000)      NULL,
    ThumbnailUrl    NVARCHAR(500)       NULL,
    ProjectUrl      NVARCHAR(500)       NULL,   -- Live Demo URL
    RepositoryUrl   NVARCHAR(500)       NULL,   -- GitHub URL
    TechStack       NVARCHAR(500)       NULL,   -- JSON Array
    CompletedAt     DATETIME            NULL,
    SortOrder       INT                 NOT NULL DEFAULT 0,
    IsPublished     BIT                 NOT NULL DEFAULT 1,
    CreatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

CREATE INDEX IX_Portfolios_AgentId ON Portfolios(AgentId);
```

---

### 2.10 Leads (Customer Contact)

```sql
CREATE TABLE Leads (
    Id              UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    AgentId         UNIQUEIDENTIFIER    NOT NULL REFERENCES AgentProfiles(Id),
    ClientUserId    UNIQUEIDENTIFIER    NULL REFERENCES Users(Id),
    ClientName      NVARCHAR(100)       NOT NULL,
    ClientEmail     NVARCHAR(255)       NOT NULL,
    Subject         NVARCHAR(255)       NOT NULL,
    Message         NVARCHAR(3000)      NOT NULL,
    Budget          NVARCHAR(100)       NULL,   -- "10,000 - 50,000 THB"
    Timeline        NVARCHAR(100)       NULL,   -- "1-3 months"
    Status          NVARCHAR(20)        NOT NULL DEFAULT 'New',
                                        -- New | Viewed | Replied | Closed
    CreatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE(),
    UpdatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE()
);

CREATE INDEX IX_Leads_AgentId ON Leads(AgentId);
CREATE INDEX IX_Leads_Status ON Leads(Status);
```

---

### 2.11 Ads (Phase 2)

```sql
CREATE TABLE Ads (
    Id              UNIQUEIDENTIFIER    PRIMARY KEY DEFAULT NEWID(),
    Title           NVARCHAR(200)       NOT NULL,
    ImageUrl        NVARCHAR(500)       NOT NULL,
    TargetUrl       NVARCHAR(500)       NOT NULL,
    Position        NVARCHAR(50)        NOT NULL,   -- TopBanner | Sidebar | InContent
    StartDate       DATETIME            NOT NULL,
    EndDate         DATETIME            NOT NULL,
    IsActive        BIT                 NOT NULL DEFAULT 1,
    ClickCount      INT                 NOT NULL DEFAULT 0,
    ImpressionCount INT                 NOT NULL DEFAULT 0,
    CreatedAt       DATETIME            NOT NULL DEFAULT GETUTCDATE()
);
```

---

## 3. Domain Models (C# Entity Classes)

```csharp
// DevBlog.Domain/Entities/BaseEntity.cs
public abstract class BaseEntity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
}

// DevBlog.Domain/Entities/User.cs
public class User : BaseEntity
{
    public string Username { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public UserRole Role { get; set; } = UserRole.Reader;
    public string? DisplayName { get; set; }
    public string? AvatarUrl { get; set; }
    public string? Bio { get; set; }
    public bool IsEmailVerified { get; set; } = false;
    public bool IsActive { get; set; } = true;
    public int FailedLoginAttempts { get; set; } = 0;
    public DateTime? LockedUntil { get; set; }

    // Navigation Properties
    public ICollection<Post> Posts { get; set; } = new List<Post>();
    public AgentProfile? AgentProfile { get; set; }
    public ICollection<RefreshToken> RefreshTokens { get; set; } = new List<RefreshToken>();
}

// DevBlog.Domain/Entities/Post.cs
public class Post : BaseEntity
{
    public string Title { get; set; } = string.Empty;
    public string Slug { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string? Excerpt { get; set; }
    public string? CoverImageUrl { get; set; }
    public PostStatus Status { get; set; } = PostStatus.Draft;
    public int ViewCount { get; set; } = 0;
    public int ReadTimeMinutes { get; set; } = 1;
    public string? MetaTitle { get; set; }
    public string? MetaDescription { get; set; }
    public DateTime? PublishedAt { get; set; }
    public DateTime? DeletedAt { get; set; }

    // Foreign Keys
    public Guid AuthorId { get; set; }
    public int CategoryId { get; set; }

    // Navigation Properties
    public User Author { get; set; } = null!;
    public Category Category { get; set; } = null!;
    public ICollection<Tag> Tags { get; set; } = new List<Tag>();
}

// DevBlog.Domain/Entities/AgentProfile.cs
public class AgentProfile : BaseEntity
{
    public Guid UserId { get; set; }
    public string? Headline { get; set; }
    public string? Bio { get; set; }
    public string? Skills { get; set; }          // JSON string
    public decimal? HourlyRate { get; set; }
    public decimal? MinBudget { get; set; }
    public AgentAvailability Availability { get; set; } = AgentAvailability.Available;
    public string? GithubUrl { get; set; }
    public string? LinkedInUrl { get; set; }
    public string? WebsiteUrl { get; set; }
    public AgentStatus Status { get; set; } = AgentStatus.PendingApproval;
    public string? RejectionReason { get; set; }
    public DateTime? ApprovedAt { get; set; }
    public Guid? ApprovedByUserId { get; set; }

    // Navigation Properties
    public User User { get; set; } = null!;
    public ICollection<Portfolio> Portfolios { get; set; } = new List<Portfolio>();
    public ICollection<Lead> Leads { get; set; } = new List<Lead>();
}
```

---

## 4. Enums

```csharp
// DevBlog.Domain/Enums/UserRole.cs
public enum UserRole
{
    Reader = 0,
    Author = 1,
    Agent  = 2,
    Admin  = 99
}

// DevBlog.Domain/Enums/PostStatus.cs
public enum PostStatus
{
    Draft         = 0,
    PendingReview = 1,
    Published     = 2,
    Rejected      = 3
}

// DevBlog.Domain/Enums/AgentStatus.cs
public enum AgentStatus
{
    PendingApproval = 0,
    Active          = 1,
    Suspended       = 2,
    Rejected        = 3
}

// DevBlog.Domain/Enums/AgentAvailability.cs
public enum AgentAvailability
{
    Available    = 0,
    Busy         = 1,
    NotAvailable = 2
}
```

---

## 5. EF Core DbContext

```csharp
// DevBlog.Infrastructure/Data/AppDbContext.cs
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    public DbSet<User>          Users           { get; set; }
    public DbSet<Post>          Posts           { get; set; }
    public DbSet<Category>      Categories      { get; set; }
    public DbSet<Tag>           Tags            { get; set; }
    public DbSet<AgentProfile>  AgentProfiles   { get; set; }
    public DbSet<Portfolio>     Portfolios      { get; set; }
    public DbSet<Lead>          Leads           { get; set; }
    public DbSet<RefreshToken>  RefreshTokens   { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // PostTags Many-to-Many
        modelBuilder.Entity<Post>()
            .HasMany(p => p.Tags)
            .WithMany(t => t.Posts)
            .UsingEntity("PostTags");

        // Global Query Filter — Soft Delete
        modelBuilder.Entity<Post>()
            .HasQueryFilter(p => p.DeletedAt == null);

        // Auto-update UpdatedAt
        // (ใช้ Interceptor หรือ Override SaveChangesAsync)

        base.OnModelCreating(modelBuilder);
    }

    public override async Task<int> SaveChangesAsync(CancellationToken ct = default)
    {
        // Auto-set UpdatedAt
        foreach (var entry in ChangeTracker.Entries<BaseEntity>())
        {
            if (entry.State == EntityState.Modified)
                entry.Entity.UpdatedAt = DateTime.UtcNow;
        }
        return await base.SaveChangesAsync(ct);
    }
}
```

---

## 6. Migrations Commands

```bash
# สร้าง Initial Migration
dotnet ef migrations add InitialCreate --project DevBlog.Infrastructure --startup-project DevBlog.API

# Apply Migration ไปยัง Database
dotnet ef database update --project DevBlog.Infrastructure --startup-project DevBlog.API

# สร้าง SQL Script
dotnet ef migrations script --output migration.sql

# Rollback Migration
dotnet ef database update PreviousMigrationName
```

---

## 7. Database Conventions & Standards

| Rule | Description |
|---|---|
| Primary Key | GUID (Uniqueidentifier) สำหรับ User-facing tables, INT สำหรับ Lookup tables |
| Naming | PascalCase สำหรับ Table/Column ทุกตัว |
| Soft Delete | ใช้ `DeletedAt DATETIME NULL` แทนการลบจริง |
| Timestamps | ทุก Table ต้องมี `CreatedAt` และ `UpdatedAt` |
| Foreign Keys | ชื่อ `{TableName}Id` เสมอ |
| Indexes | สร้าง Index ทุก Foreign Key และ Column ที่ Query บ่อย |
| String Encoding | NVARCHAR รองรับ Unicode (ภาษาไทย) |
| Sensitive Data | Hash Password ด้วย BCrypt (cost factor 12) |
