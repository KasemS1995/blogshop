# ARCHITECTURE — System Design Document
# Project: DevBlog Platform

**Version:** 1.0
**Date:** 2026-03-05

---

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        INTERNET / USER                          │
└──────────────────────────────┬──────────────────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │   CDN / Cloudflare  │  (Static Assets, DDoS Protection)
                    └──────────┬──────────┘
                               │
              ┌────────────────┼────────────────┐
              │                │                │
   ┌──────────▼──────────┐     │    ┌───────────▼──────────┐
   │   Next.js Frontend  │     │    │   File Storage       │
   │   (Port 3000)       │     │    │   (R2 / Azure Blob)  │
   │   - SSR/SSG Pages   │     │    │   - Portfolio Images │
   │   - App Router      │     │    │   - Post Cover       │
   │   - Tailwind CSS    │     │    └──────────────────────┘
   └──────────┬──────────┘     │
              │                │
              │ HTTP/REST      │
              │                │
   ┌──────────▼──────────┐     │
   │  ASP.NET Core API   │     │
   │  (Port 5000)        │     │
   │  - Auth Service     │     │
   │  - Blog Service     │     │
   │  - Agent Service    │     │
   │  - Admin Service    │     │
   └──────────┬──────────┘     │
              │                │
   ┌──────────▼──────────┐     │
   │   SQL Server /      │     │
   │   PostgreSQL        │     │
   │   (Port 1433/5432)  │     │
   └─────────────────────┘     │
                               │
              ┌────────────────┘
              │
   ┌──────────▼──────────┐
   │   Redis Cache       │  (Phase 2)
   │   (Port 6379)       │
   └─────────────────────┘
```

---

## 2. Frontend Architecture (Next.js)

```
frontend/
├── app/                          # App Router (Next.js 14+)
│   ├── (public)/                 # Public Routes (ไม่ต้อง Login)
│   │   ├── page.tsx              # Home — Blog Listing
│   │   ├── blog/
│   │   │   ├── page.tsx          # Blog List
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Blog Detail (SSG)
│   │   ├── agents/
│   │   │   ├── page.tsx          # Agent Directory
│   │   │   └── [username]/
│   │   │       └── page.tsx      # Agent Profile
│   │   └── auth/
│   │       ├── login/page.tsx
│   │       └── register/page.tsx
│   │
│   ├── (dashboard)/              # Protected Routes (ต้อง Login)
│   │   ├── layout.tsx            # Dashboard Layout
│   │   ├── dashboard/page.tsx    # User Dashboard
│   │   ├── posts/
│   │   │   ├── page.tsx          # My Posts
│   │   │   ├── new/page.tsx      # Create Post
│   │   │   └── [id]/edit/page.tsx
│   │   └── portfolio/
│   │       ├── page.tsx          # My Portfolio
│   │       └── new/page.tsx      # Add Portfolio Item
│   │
│   └── (admin)/                  # Admin Routes
│       ├── layout.tsx
│       └── admin/
│           ├── page.tsx          # Admin Dashboard
│           ├── users/page.tsx
│           ├── posts/page.tsx
│           └── agents/page.tsx
│
├── components/
│   ├── ui/                       # Reusable UI Components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   └── Modal.tsx
│   ├── blog/
│   │   ├── PostCard.tsx
│   │   ├── PostEditor.tsx        # MDX Editor
│   │   └── PostContent.tsx
│   ├── agent/
│   │   ├── AgentCard.tsx
│   │   └── PortfolioCard.tsx
│   └── layout/
│       ├── Navbar.tsx
│       ├── Footer.tsx
│       └── Sidebar.tsx
│
├── lib/
│   ├── api.ts                    # API Client (fetch wrapper)
│   ├── auth.ts                   # Auth helpers
│   └── utils.ts
│
├── hooks/
│   ├── useAuth.ts
│   ├── usePosts.ts
│   └── useAgents.ts
│
└── types/
    ├── post.ts
    ├── user.ts
    └── agent.ts
```

---

## 3. Backend Architecture (ASP.NET Core)

```
backend/
├── DevBlog.API/                  # Web API Project
│   ├── Controllers/
│   │   ├── AuthController.cs
│   │   ├── PostsController.cs
│   │   ├── AgentsController.cs
│   │   ├── PortfolioController.cs
│   │   └── AdminController.cs
│   ├── Middleware/
│   │   ├── ExceptionMiddleware.cs
│   │   ├── RateLimitMiddleware.cs
│   │   └── JwtMiddleware.cs
│   └── Program.cs
│
├── DevBlog.Application/          # Business Logic Layer
│   ├── Services/
│   │   ├── AuthService.cs
│   │   ├── PostService.cs
│   │   ├── AgentService.cs
│   │   └── EmailService.cs
│   ├── DTOs/                     # Data Transfer Objects
│   │   ├── Auth/
│   │   │   ├── LoginDto.cs
│   │   │   └── RegisterDto.cs
│   │   ├── Post/
│   │   │   ├── CreatePostDto.cs
│   │   │   └── PostResponseDto.cs
│   │   └── Agent/
│   └── Interfaces/
│       ├── IAuthService.cs
│       ├── IPostService.cs
│       └── IAgentService.cs
│
├── DevBlog.Infrastructure/       # Data Access Layer
│   ├── Data/
│   │   ├── AppDbContext.cs
│   │   └── Migrations/
│   ├── Repositories/
│   │   ├── PostRepository.cs
│   │   ├── UserRepository.cs
│   │   └── AgentRepository.cs
│   └── Services/
│       └── FileUploadService.cs
│
└── DevBlog.Domain/               # Core Domain Models
    ├── Entities/
    │   ├── User.cs
    │   ├── Post.cs
    │   ├── Agent.cs
    │   └── Portfolio.cs
    ├── Enums/
    │   ├── UserRole.cs
    │   └── PostStatus.cs
    └── Common/
        └── BaseEntity.cs
```

### 3.1 Clean Architecture Layers

```
┌─────────────────────────────────────────┐
│           API Layer (Controllers)        │  ← HTTP In/Out
├─────────────────────────────────────────┤
│         Application Layer (Services)    │  ← Business Logic
├─────────────────────────────────────────┤
│        Infrastructure Layer (Repos)     │  ← Database I/O
├─────────────────────────────────────────┤
│            Domain Layer (Entities)      │  ← Core Models
└─────────────────────────────────────────┘

กฎ: แต่ละ Layer ติดต่อกัน Layer ด้านในเท่านั้น
Domain ← Infrastructure ← Application ← API
```

---

## 4. Flowcharts

### 4.1 User Registration Flow

```mermaid
flowchart TD
    A([User เข้าหน้า Register]) --> B[กรอก Email, Password, Username]
    B --> C{Validate Input}
    C -->|Invalid| D[แสดง Error Message]
    D --> B
    C -->|Valid| E{Email ซ้ำไหม?}
    E -->|ซ้ำ| F[แสดง 'Email นี้ถูกใช้แล้ว']
    F --> B
    E -->|ไม่ซ้ำ| G[Hash Password ด้วย BCrypt]
    G --> H[บันทึก User ลง DB with Role=Reader]
    H --> I[ส่ง Verification Email]
    I --> J[Redirect ไปหน้า 'Check your email']
    J --> K([User คลิก Link ใน Email])
    K --> L[Verify Token ใน DB]
    L -->|Token หมดอายุ| M[แสดง 'ลิงก์หมดอายุ']
    L -->|Valid| N[Mark Email as Verified]
    N --> O[Redirect ไปหน้า Login]
    O --> P([สำเร็จ])
```

### 4.2 Login & JWT Flow

```mermaid
flowchart TD
    A([User Login]) --> B[ส่ง Email + Password]
    B --> C{ค้นหา User ใน DB}
    C -->|ไม่พบ| D[Return 401 Unauthorized]
    C -->|พบ| E{Check Login Attempts}
    E -->|เกิน 5 ครั้ง / 15 นาที| F[Return 429 Too Many Requests]
    E -->|ปกติ| G{Verify Password}
    G -->|ผิด| H[เพิ่ม Failed Attempt Count]
    H --> D
    G -->|ถูก| I[Reset Failed Attempts]
    I --> J[สร้าง JWT Access Token - 15 min]
    J --> K[สร้าง Refresh Token - 7 days]
    K --> L[บันทึก Refresh Token ใน DB]
    L --> M[Return Access Token + Refresh Token]
    M --> N([Frontend เก็บ Token])

    N --> O{Access Token หมดอายุ?}
    O -->|ยัง| P[ใช้งาน API ได้ปกติ]
    O -->|หมดแล้ว| Q[ส่ง Refresh Token ไป /auth/refresh]
    Q --> R{Refresh Token Valid?}
    R -->|หมดอายุ/ไม่พบ| S[Redirect ไปหน้า Login]
    R -->|Valid| T[ออก Access Token ใหม่]
    T --> P
```

### 4.3 Create Blog Post Flow

```mermaid
flowchart TD
    A([Author เข้าหน้า New Post]) --> B{Check Auth}
    B -->|ไม่ได้ Login| C[Redirect ไปหน้า Login]
    B -->|Login แล้ว| D{Check Role}
    D -->|Role = Reader| E[แสดง 403 Forbidden]
    D -->|Role = Author/Admin| F[แสดงหน้า Editor]

    F --> G[กรอก Title, Content, Category, Tags]
    G --> H[เลือก Cover Image]
    H --> I{Action ที่เลือก}

    I -->|Save Draft| J[บันทึก Status=Draft]
    I -->|Publish| K{Validate Form}

    K -->|Incomplete| L[แสดง Error]
    L --> G
    K -->|Complete| M[Upload Cover Image ไป Storage]
    M --> N[Auto-generate Slug จาก Title]
    N --> O{Phase ปัจจุบัน}
    O -->|Phase 1| P[บันทึก Status=Published ทันที]
    O -->|Phase 2| Q[บันทึก Status=Pending Review]
    Q --> R[Notify Admin]

    P --> S[Return Post URL]
    S --> T([แสดงหน้า Post])
```

### 4.4 Agent Registration Flow

```mermaid
flowchart TD
    A([User ต้องการเป็น Agent]) --> B{มี Account แล้ว?}
    B -->|ยังไม่มี| C[Register ปกติก่อน]
    C --> D
    B -->|มีแล้ว| D[เข้าหน้า 'Apply as Agent']

    D --> E[กรอก Profile Info]
    E --> F[กรอก Skills & Expertise]
    F --> G[กรอก Hourly Rate / Budget]
    G --> H[อัพโหลด Portfolio Projects อย่างน้อย 1 ชิ้น]
    H --> I[Submit Application]

    I --> J[บันทึก Status=PendingApproval]
    J --> K[Notify Admin ผ่าน Email]
    K --> L([Admin Review])

    L --> M{Admin Decision}
    M -->|Approve| N[Update Status=Active]
    N --> O[Update User Role=Agent]
    O --> P[ส่ง Email แจ้ง Agent]
    P --> Q([Profile แสดงสาธารณะ])

    M -->|Reject| R[บันทึก Rejection Reason]
    R --> S[ส่ง Email แจ้งเหตุผล]
    S --> T([Agent แก้ไขและ Submit ใหม่])
```

### 4.5 Customer Contact Agent Flow

```mermaid
flowchart TD
    A([ลูกค้าดู Agent Profile]) --> B[คลิก 'ติดต่อ']
    B --> C{ลูกค้า Login แล้ว?}
    C -->|ยัง| D[Show Login Modal]
    D --> E[Login/Register]
    E --> B
    C -->|แล้ว| F[แสดง Contact Form]

    F --> G[กรอก Project Description]
    G --> H[กรอก Budget Range]
    H --> I[กรอก Timeline]
    I --> J[Submit]

    J --> K[บันทึก Lead ใน DB]
    K --> L[ส่ง Email แจ้ง Agent]
    L --> M[ส่ง Email Confirm ลูกค้า]
    M --> N([แสดง 'ส่งคำขอสำเร็จ'])

    N --> O([Agent รับ Email])
    O --> P{Agent ตอบกลับ?}
    P -->|ใช่| Q[Reply ผ่าน Platform]
    P -->|ไม่| R[Auto-remind หลัง 48 ชม.]
```

---

## 5. Deployment Architecture

### 5.1 Local Development (Docker Compose)

```yaml
# docker-compose.yml Overview
services:
  frontend:     # Next.js - Port 3000
  backend:      # ASP.NET Core - Port 5000
  db:           # SQL Server / PostgreSQL - Port 1433
  redis:        # Redis Cache - Port 6379 (Phase 2)
```

### 5.2 Production Deployment

```
┌──────────────────────────────────────────────────────────┐
│                     Cloudflare (DNS + CDN)               │
└──────────────┬───────────────────────┬───────────────────┘
               │                       │
    ┌──────────▼──────────┐ ┌──────────▼──────────┐
    │  Vercel / Railway   │ │  VPS / DigitalOcean │
    │  (Next.js Frontend) │ │  (ASP.NET Core API) │
    └─────────────────────┘ └──────────┬──────────┘
                                       │
                            ┌──────────▼──────────┐
                            │  Managed DB Service  │
                            │  (Neon / Supabase)   │
                            └─────────────────────┘
```

**ข้อแนะนำสำหรับ Phase 1 (ประหยัดค่าใช้จ่าย):**
- Frontend: Vercel (Free Tier)
- Backend: Railway (Free Tier) หรือ VPS $5/month
- Database: Neon Serverless PostgreSQL (Free Tier) หรือ Supabase

---

## 6. Security Architecture

```
Client Request
     │
     ▼
[HTTPS Only] ← Force HTTP→HTTPS Redirect
     │
     ▼
[Rate Limiting] ← ป้องกัน Brute Force / DDoS
     │
     ▼
[JWT Validation Middleware] ← ตรวจ Token ทุก Protected Route
     │
     ▼
[Role Authorization] ← ตรวจ Permission ตาม Role
     │
     ▼
[Input Validation] ← FluentValidation
     │
     ▼
[Controller/Service] ← Business Logic
     │
     ▼
[EF Core ORM] ← ป้องกัน SQL Injection
     │
     ▼
[Database]
```

---

## 7. API Communication Pattern

```
Frontend (Next.js)          Backend (ASP.NET Core)
       │                            │
       │  POST /api/auth/login      │
       │ ─────────────────────────► │
       │                            │ ← Validate Credentials
       │  200 OK + JWT Token        │
       │ ◄───────────────────────── │
       │                            │
       │  GET /api/posts            │
       │  Header: Bearer {token}    │
       │ ─────────────────────────► │
       │                            │ ← Verify JWT
       │  200 OK + Posts[]          │ ← Query DB
       │ ◄───────────────────────── │
       │                            │
       │  POST /api/posts           │
       │  Header: Bearer {token}    │
       │  Body: { title, content }  │
       │ ─────────────────────────► │
       │                            │ ← Check Role = Author
       │  201 Created + Post        │ ← Save to DB
       │ ◄───────────────────────── │
```

---

## 8. State Management (Frontend)

```
Next.js App
    │
    ├── Server State (React Query / SWR)
    │   ├── Blog Posts (เก็บ Cache, Refetch อัตโนมัติ)
    │   ├── Agent List
    │   └── User Profile
    │
    └── Client State (Zustand / Context)
        ├── Auth State (isLoggedIn, user, token)
        ├── UI State (modal open/close, loading)
        └── Form State (React Hook Form)
```

---

## 9. Error Handling Strategy

| Layer | วิธีจัดการ |
|---|---|
| Frontend | React Error Boundary + Toast Notification |
| API Calls | Try-catch + Axios Interceptor |
| Backend Controller | Global Exception Middleware |
| Backend Service | Custom Exception Types (NotFoundException, etc.) |
| Database | EF Core Transaction + Rollback |

**HTTP Status Codes ที่ใช้:**
```
200 OK           — สำเร็จ (GET)
201 Created      — สร้างสำเร็จ (POST)
204 No Content   — ลบสำเร็จ (DELETE)
400 Bad Request  — Input ไม่ถูกต้อง
401 Unauthorized — ไม่ได้ Login หรือ Token หมดอายุ
403 Forbidden    — ไม่มีสิทธิ์
404 Not Found    — ไม่พบข้อมูล
409 Conflict     — ข้อมูลซ้ำ (Email ซ้ำ ฯลฯ)
429 Too Many     — Rate Limit เกิน
500 Server Error — Backend Error (ไม่แสดง Detail ให้ Client)
```
