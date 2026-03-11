# PHASE PLAN — Development Roadmap
# Project: DevBlog Platform

**Version:** 1.0
**Date:** 2026-03-05

---

## Overview

```
Phase 1 ── โครงสร้างพื้นฐาน + MVP
   ├── Auth System (Login/Register)
   ├── Blog System (Post CRUD)
   └── Agent System (Portfolio)

Phase 2 ── ระบบรายได้ + UX ดีขึ้น
   ├── Payment System
   ├── Ads Integration
   ├── Admin Dashboard (Full)
   └── Performance Optimization

Phase 3+ (อนาคต)
   ├── Mobile Responsive (ดีขึ้น)
   ├── Real-time Notifications
   └── AI Features
```

---

# PHASE 1 — Foundation & MVP

**เป้าหมาย:** มีเว็บโครงสร้างทำงานได้จริง, Deploy ขึ้น Cloud ได้, แสดงผลงานให้คนเห็นได้

---

## Sprint 1: Project Setup & Infrastructure

**สิ่งที่ต้องทำ:**

### Backend (ASP.NET Core)
- [ ] สร้าง Solution ด้วย Clean Architecture
  ```bash
  dotnet new sln -n DevBlog
  dotnet new webapi -n DevBlog.API
  dotnet new classlib -n DevBlog.Domain
  dotnet new classlib -n DevBlog.Application
  dotnet new classlib -n DevBlog.Infrastructure
  dotnet sln add DevBlog.API DevBlog.Domain DevBlog.Application DevBlog.Infrastructure
  ```
- [ ] ติดตั้ง NuGet Packages:
  - `Microsoft.EntityFrameworkCore.SqlServer` หรือ `Npgsql.EntityFrameworkCore.PostgreSQL`
  - `Microsoft.AspNetCore.Authentication.JwtBearer`
  - `BCrypt.Net-Next` (Hash Password)
  - `FluentValidation.AspNetCore` (Validate Input)
  - `AutoMapper.Extensions.Microsoft.DependencyInjection`
  - `Swashbuckle.AspNetCore` (Swagger UI)
- [ ] ตั้งค่า `appsettings.json` (ConnectionString, JWT Secret)
- [ ] สร้าง Domain Entities ทั้งหมด
- [ ] ตั้งค่า AppDbContext + EF Core
- [ ] รัน Initial Migration
- [ ] ตั้งค่า CORS Policy
- [ ] ตั้งค่า Global Exception Middleware
- [ ] ตั้งค่า Swagger UI

### Frontend (Next.js)
- [ ] สร้างโปรเจค Next.js 14
  ```bash
  npx create-next-app@latest devblog-frontend --typescript --tailwind --app
  ```
- [ ] ติดตั้ง Packages:
  - `axios` (HTTP Client)
  - `zustand` (State Management)
  - `react-hook-form` + `zod` (Form + Validation)
  - `@tanstack/react-query` (Server State)
  - `next-mdx-remote` (MDX Rendering)
  - `react-hot-toast` (Notifications)
  - `lucide-react` (Icons)
- [ ] ตั้งค่า Tailwind Config (font, colors)
- [ ] สร้าง Layout Component (Navbar, Footer)
- [ ] สร้าง API Client (`lib/api.ts`)

### Docker
- [ ] สร้าง `Dockerfile` สำหรับ Backend
- [ ] สร้าง `Dockerfile` สำหรับ Frontend
- [ ] สร้าง `docker-compose.yml` สำหรับ Local Dev

**Deliverable:** Project Structure พร้อม, Swagger UI แสดงได้, Next.js Homepage โหลดได้

---

## Sprint 2: Authentication System

**สิ่งที่ต้องทำ:**

### Backend
- [ ] `POST /api/auth/register`
  - Validate Input (FluentValidation)
  - Check Email/Username Duplicate
  - Hash Password (BCrypt, cost 12)
  - Save User (Role=Reader)
  - Generate Email Verify Token
  - (Phase 1 Simple) Skip Email Verify → Mark Verified ทันที
- [ ] `POST /api/auth/login`
  - Validate Credentials
  - Check Lock Status
  - Track Failed Attempts
  - Generate JWT Access Token (15 min)
  - Generate Refresh Token (7 days, store in DB)
  - Return both tokens
- [ ] `POST /api/auth/refresh`
  - Validate Refresh Token from DB
  - Issue new Access Token
  - Rotate Refresh Token (Revoke old, Issue new)
- [ ] `POST /api/auth/logout`
  - Revoke Refresh Token
- [ ] JWT Middleware (ตรวจ Token ทุก Request)
- [ ] Role Authorization Attribute (`[Authorize(Roles = "Admin")]`)

### Frontend
- [ ] หน้า `/auth/login`
  - Form: Email, Password
  - Error Display
  - เชื่อมต่อ API
  - เก็บ Access Token ใน Zustand Store
  - เก็บ Refresh Token ใน Cookie (httpOnly จาก Backend) หรือ localStorage (Phase 1 Simple)
- [ ] หน้า `/auth/register`
  - Form: Username, Email, Password, DisplayName
  - Client-side Validation (Zod)
  - Success Message
- [ ] Auth Context/Store (Zustand)
  - `isLoggedIn`, `user`, `token`
  - `login()`, `logout()`, `refreshToken()`
- [ ] Protected Route HOC / Middleware
- [ ] Auto Refresh Token เมื่อ 401

**Deliverable:** Login/Register ทำงานได้, JWT แนบทุก Request, Route Guard ทำงาน

---

## Sprint 3: Blog System

**สิ่งที่ต้องทำ:**

### Backend
- [ ] Seed Data: Categories และ Tags เริ่มต้น
- [ ] `GET /api/posts` — List Posts (Paginated)
- [ ] `GET /api/posts/{slug}` — Get Post + เพิ่ม ViewCount
- [ ] `POST /api/posts` — Create Post (Author/Admin)
  - Auto-generate Slug จาก Title
  - Auto-calculate ReadTime (word count / 200)
- [ ] `PUT /api/posts/{id}` — Update Post (ตรวจเจ้าของ)
- [ ] `POST /api/posts/{id}/publish` — เปลี่ยน Status
- [ ] `DELETE /api/posts/{id}` — Soft Delete
- [ ] `GET /api/posts/my` — My Posts (Author)
- [ ] `GET /api/categories` — List Categories
- [ ] `GET /api/tags` — List Tags

### Frontend
- [ ] หน้า `/` (Home)
  - แสดง Latest Posts (Grid/List)
  - Categories Filter
  - Simple Hero Section
- [ ] หน้า `/blog`
  - Posts List + Pagination
  - Category Filter
  - Search Bar (Client-side)
- [ ] หน้า `/blog/[slug]`
  - แสดง Post Content (MDX)
  - Author Info
  - Related Posts (ตาม Category)
  - SEO Meta Tags (next/head)
- [ ] หน้า `/dashboard/posts`
  - My Posts List
  - Draft / Published Filter
- [ ] หน้า `/dashboard/posts/new`
  - Simple Textarea Editor (Phase 1 — ไม่ต้อง Rich)
  - Preview Mode
  - Category + Tags Select
  - Cover Image URL Input
  - Save Draft / Publish Button
- [ ] หน้า `/dashboard/posts/[id]/edit`

**Deliverable:** Blog อ่านได้ทั้ง Anonymous และ Login, เขียน Post ได้

---

## Sprint 4: Agent/Portfolio System

**สิ่งที่ต้องทำ:**

### Backend
- [ ] `POST /api/agents/apply` — สมัครเป็น Agent
- [ ] `GET /api/agents` — List Active Agents
- [ ] `GET /api/agents/{username}` — Agent Profile
- [ ] `POST /api/agents/me/portfolios` — Add Portfolio
- [ ] `PUT /api/agents/me/portfolios/{id}` — Update Portfolio
- [ ] `DELETE /api/agents/me/portfolios/{id}` — Delete Portfolio
- [ ] `POST /api/agents/{username}/contact` — Send Lead
- [ ] Admin: Approve/Reject Agent

### Frontend
- [ ] หน้า `/agents`
  - Grid of Agent Cards
  - Filter by Skill
  - Availability Badge
- [ ] หน้า `/agents/[username]`
  - Agent Profile Header
  - Bio + Skills
  - Portfolio Grid
  - Contact Form (ต้อง Login ก่อน)
- [ ] หน้า `/dashboard/portfolio`
  - My Portfolio List
  - Add/Edit/Delete
- [ ] หน้า Apply as Agent

**Deliverable:** Agent สมัครได้, Portfolio แสดงได้, ลูกค้าส่ง Contact Form ได้

---

## Sprint 5: Admin Dashboard (Basic) + Polish

**สิ่งที่ต้องทำ:**

### Backend
- [ ] Admin API ทั้งหมด (Users, Posts, Agents)
- [ ] File Upload API (Cloudflare R2 / Local Storage Phase 1)

### Frontend
- [ ] หน้า `/admin`
  - Stats: User Count, Post Count, Lead Count
- [ ] หน้า `/admin/users`
  - User List + Role Change
- [ ] หน้า `/admin/posts`
  - All Posts + Approve/Reject
- [ ] หน้า `/admin/agents`
  - Agent Applications + Approve/Reject

### SEO & Polish
- [ ] `sitemap.xml` dynamic generation
- [ ] `robots.txt`
- [ ] OG Tags สำหรับทุก Page
- [ ] 404 Page
- [ ] Loading States (Skeleton)
- [ ] Error Boundaries
- [ ] Mobile Responsive ทุกหน้า

**Deliverable:** Phase 1 Complete — Deploy ขึ้น Production ได้

---

## Phase 1 Checklist สรุป

```
Backend API
  ✅ Auth (Register, Login, Refresh, Logout)
  ✅ Posts (CRUD + Publish + My Posts)
  ✅ Categories & Tags
  ✅ Agents (Apply, Profile, Portfolio CRUD)
  ✅ Lead (Contact Form)
  ✅ Admin (Basic)
  ✅ File Upload

Frontend Pages
  ✅ Home (Blog Listing)
  ✅ Blog List + Search
  ✅ Blog Detail (MDX)
  ✅ Login / Register
  ✅ Dashboard (My Posts, My Portfolio)
  ✅ Post Editor (Create/Edit)
  ✅ Agent Directory
  ✅ Agent Profile + Contact Form
  ✅ Admin Dashboard (Basic)
  ✅ 404 Page

Infrastructure
  ✅ Docker Compose (Local)
  ✅ Deploy Frontend (Vercel)
  ✅ Deploy Backend (Railway/VPS)
  ✅ Database (Neon/Supabase Free)
  ✅ CI/CD (GitHub Actions)
```

---

# PHASE 2 — Monetization & Growth

**เป้าหมาย:** เริ่มสร้างรายได้, ปรับปรุง UX, รองรับ User เพิ่มขึ้น

---

## Sprint 6: Enhanced Blog Experience

- [ ] Rich Text Editor (TipTap หรือ Notion-like)
- [ ] Code Syntax Highlighting (Shiki)
- [ ] Table of Contents (Auto-generate)
- [ ] Comment System (Disqus หรือ Custom)
- [ ] Post Reactions (Like, Bookmark)
- [ ] Share Buttons (Twitter, Facebook, Copy Link)
- [ ] Full-text Search (PostgreSQL FTS หรือ Algolia)
- [ ] Email Verify ระบบ จริง (SMTP / Resend.io)
- [ ] Post Approval Flow (Admin Approve ก่อน Publish)
- [ ] Author Subscription (Notify เมื่อมี Post ใหม่)

---

## Sprint 7: Payment System

- [ ] เลือก Payment Gateway: **Omise** (Thai-friendly) หรือ **Stripe**
- [ ] Agent Subscription Plans:
  ```
  Free Tier:    Portfolio 3 ชิ้น, Lead 5/เดือน
  Basic  299/เดือน: Portfolio 10 ชิ้น, Lead 20/เดือน
  Pro    699/เดือน: Portfolio ไม่จำกัด, Lead ไม่จำกัด, Featured Profile
  ```
- [ ] Checkout Flow (Frontend)
- [ ] Webhook สำหรับ Payment Confirm
- [ ] Invoice Generation (PDF)
- [ ] Subscription Management (ยกเลิก, อัพเกรด)
- [ ] Payment History Dashboard

---

## Sprint 8: Ads System

- [ ] Google AdSense Integration
- [ ] Ad Placement Components:
  - `<TopBanner />` — Top of Blog List
  - `<SidebarAd />` — Sticky Sidebar
  - `<InContentAd />` — ระหว่าง Content (ทุก 10 Paragraph)
- [ ] Custom Ad System (Admin สร้าง Ad)
- [ ] Ad Analytics (Impression, Click)
- [ ] A/B Testing สำหรับ Ad Placement

---

## Sprint 9: Performance & Scale

- [ ] Redis Cache สำหรับ:
  - Blog List (cache 5 นาที)
  - Agent Directory (cache 10 นาที)
  - User Profile (cache 15 นาที)
- [ ] Image CDN (Cloudflare Images)
- [ ] Database Query Optimization (Indexes, Query Plan)
- [ ] API Response Caching (ETag, Cache-Control)
- [ ] Load Testing (k6 / Artillery)
- [ ] Monitoring (Sentry สำหรับ Error, Grafana สำหรับ Metrics)

---

## Sprint 10: Growth Features

- [ ] Newsletter Subscription
- [ ] Email Marketing Integration (Mailchimp / Resend)
- [ ] Sitemap ครอบคลุม (Posts, Agents)
- [ ] Google Analytics 4 Integration
- [ ] Social Login (Google OAuth)
- [ ] Author Analytics Dashboard (View Count, Top Posts)
- [ ] Agent Analytics (Profile Views, Lead Count)
- [ ] SEO Enhancement (JSON-LD Schema, Breadcrumbs)

---

## Phase 2 Milestone Summary

| Milestone | KPI |
|---|---|
| Payment Live | Agent แรก Subscribe |
| AdSense Approved | รายได้แรกจาก Ads |
| 1,000 Users | Community เริ่มโต |
| 100 Posts | Content เพียงพอสำหรับ SEO |
| Revenue 5,000 THB/เดือน | Break-even คร่าวๆ |

---

# Phase 3+ (Future)

| Feature | Description |
|---|---|
| Mobile App | React Native หรือ PWA |
| Real-time Chat | Socket.io ระหว่าง Agent-Client |
| AI Writing Assistant | GPT-4 ช่วยเขียน Blog Outline |
| Multi-language | EN/TH Toggle |
| Job Board | ประกาศงาน Freelance |
| Learning Path | Course-like Structure |
| Podcast/Video | Embed Media Content |

---

# Tech Debt & Best Practices

**ต้องทำตั้งแต่ Phase 1:**

```
Security
  ├── HTTPS บังคับ (Redirect HTTP → HTTPS)
  ├── Rate Limiting ทุก Endpoint
  ├── Input Sanitization (ป้องกัน XSS)
  ├── CORS เฉพาะ Domain ที่อนุญาต
  └── Secrets ไม่เขียนใน Code (ใช้ env vars)

Code Quality
  ├── Unit Tests สำหรับ Service Layer (xUnit)
  ├── Integration Tests สำหรับ API Endpoints
  ├── TypeScript Strict Mode (Frontend)
  ├── ESLint + Prettier (Frontend)
  └── SonarQube / Code Review (GitHub PR)

Git Workflow
  ├── main        — Production Ready
  ├── develop     — Integration Branch
  ├── feature/*   — New Features
  └── fix/*       — Bug Fixes

Commit Message Format
  feat: add blog post creation API
  fix: resolve JWT refresh token rotation bug
  chore: update dependencies
  docs: add API documentation
```

---

# Environment Setup Quick Start

```bash
# 1. Clone repo
git clone https://github.com/yourusername/devblog.git
cd devblog

# 2. Start local environment
docker-compose up -d

# 3. Apply database migrations
cd backend
dotnet ef database update --project DevBlog.Infrastructure --startup-project DevBlog.API

# 4. Start Frontend (Dev)
cd frontend
npm install
npm run dev

# 5. Backend ทำงานที่ http://localhost:5000
# 6. Frontend ทำงานที่ http://localhost:3000
# 7. Swagger UI ที่ http://localhost:5000/swagger
```

---

# Decision Log

| วันที่ | การตัดสินใจ | เหตุผล |
|---|---|---|
| 2026-03-05 | ใช้ Clean Architecture | รองรับการ Scale, Test ง่าย |
| 2026-03-05 | ใช้ PostgreSQL แทน SQL Server | Free Tier มีมากกว่า (Neon/Supabase) |
| 2026-03-05 | Phase 1 Skip Email Verify | เร็วกว่า, ใส่ Phase 2 |
| 2026-03-05 | Phase 1 Publish ทันที ไม่ต้อง Approve | ลด Friction ให้ Author |
| 2026-03-05 | Zustand แทน Redux | ง่ายกว่า, Phase 1 ไม่ซับซ้อน |
