# DevBlog Platform — Project Documentation

> Blog + Freelancer Portfolio Platform สำหรับ Tech Community ไทย
> Stack: Next.js 14 + ASP.NET Core 8 + PostgreSQL

---

## Quick Navigation

| เอกสาร | เนื้อหา |
|---|---|
| [PRD.md](./PRD.md) | Product Requirements — Goals, Features, User Personas, Success Metrics |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | System Architecture — Diagrams, Flowcharts, Tech Stack |
| [DATABASE.md](./DATABASE.md) | Database Schema — Tables, ERD, Entity Classes, Migrations |
| [API_SPEC.md](./API_SPEC.md) | API Specification — Endpoints, Request/Response, Auth |
| [PHASE_PLAN.md](./PHASE_PLAN.md) | Development Plan — Sprint Tasks, Phase 1 & 2 Checklist |

---

## Project Summary

```
┌─────────────────────────────────────────────────────────────┐
│                    DevBlog Platform                          │
│                                                              │
│  Blog Platform ──► Tech Content (C#, NextJS, etc.)          │
│  Freelancer Hub ──► Portfolio Showcase + Client Leads        │
│  Revenue ──────► Ads + Agent Subscription                    │
└─────────────────────────────────────────────────────────────┘
```

**Tech Stack:**
- Frontend: `Next.js 14` + `Tailwind CSS` + `TypeScript`
- Backend: `ASP.NET Core 8` + `Entity Framework Core`
- Database: `PostgreSQL` (หรือ SQL Server)
- Auth: `JWT` + Refresh Token
- Deploy: `Vercel` (Frontend) + `Railway/VPS` (Backend) + `Neon` (DB)

---

## Architecture Overview

```
User → [Next.js Frontend :3000]
          ↕ REST API
     [ASP.NET Core API :5000]
          ↕ EF Core
     [PostgreSQL :5432]
```

**4 Layers (Clean Architecture):**
1. `DevBlog.Domain` — Entities, Enums
2. `DevBlog.Infrastructure` — DB, Repos, External Services
3. `DevBlog.Application` — Business Logic, DTOs, Interfaces
4. `DevBlog.API` — Controllers, Middleware, HTTP

---

## User Roles

| Role | สิทธิ์ |
|---|---|
| Reader | อ่าน Blog, ดู Agent Profile |
| Author | + เขียน/แก้ไข Post ของตัวเอง |
| Agent | + มี Portfolio Page, รับ Lead |
| Admin | ทุกอย่าง + Approve Users/Posts |

---

## Phase Summary

### Phase 1 — MVP (เป้าหมายปัจจุบัน)
| Feature | Status |
|---|---|
| Auth (Login/Register/JWT) | Todo |
| Blog (Read/Write/Edit/Delete) | Todo |
| Agent Portfolio | Todo |
| Admin Dashboard (Basic) | Todo |
| Deploy to Production | Todo |

### Phase 2 — Monetization
| Feature | Status |
|---|---|
| Payment (Subscription) | Future |
| Ads (Google AdSense) | Future |
| Rich Text Editor | Future |
| Redis Cache | Future |
| Full-text Search | Future |

---

## Development Setup

```bash
# Prerequisites
# - .NET SDK 8.0+
# - Node.js 20+
# - Docker Desktop
# - PostgreSQL (via Docker)

# Clone & Start
git clone <repo-url>
cd devblog

# Start DB
docker-compose up db -d

# Backend
cd backend/DevBlog.API
dotnet restore
dotnet ef database update --project ../DevBlog.Infrastructure
dotnet run

# Frontend (new terminal)
cd frontend
npm install
npm run dev

# URLs
# Frontend:  http://localhost:3000
# API:       http://localhost:5000
# Swagger:   http://localhost:5000/swagger
```

---

## Folder Structure (Proposed)

```
devblog/
├── docs/                    ← คุณอยู่ที่นี่
│   ├── README.md
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API_SPEC.md
│   └── PHASE_PLAN.md
│
├── frontend/                ← Next.js Project
│   ├── app/
│   ├── components/
│   ├── lib/
│   ├── hooks/
│   └── package.json
│
├── backend/                 ← ASP.NET Core Solution
│   ├── DevBlog.API/
│   ├── DevBlog.Application/
│   ├── DevBlog.Infrastructure/
│   ├── DevBlog.Domain/
│   └── DevBlog.sln
│
├── docker-compose.yml
├── .github/
│   └── workflows/
│       ├── frontend.yml     ← CI/CD Frontend
│       └── backend.yml      ← CI/CD Backend
└── README.md
```

---

## Key Decisions

- **ใช้ Clean Architecture** รองรับ Scale และ Test ง่าย
- **PostgreSQL** แทน SQL Server เพราะ Free Tier ดีกว่า (Neon/Supabase)
- **JWT ใน Memory** ไม่ใช้ localStorage ป้องกัน XSS
- **Soft Delete** ไม่ลบข้อมูลจริง ป้องกันอุบัติเหตุ
- **Phase 1 Skip Approval** Publish ทันที ลด Friction ให้ Author

---

*อ่าน [PHASE_PLAN.md](./PHASE_PLAN.md) สำหรับ Sprint Tasks รายละเอียด*
