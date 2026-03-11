# TASKS — Sprint Board
# Managed by: PM Agent
# Last Updated: 2026-03-06 (Sprint 1 Assigned → Dev)

---

## Legend
```
Status:
  📋 Backlog       — รอ Assign
  🔄 InProgress    — Dev กำลังทำ
  🧪 ReadyForTest  — Dev Done, รอ Tester
  🔍 Testing       — Tester กำลัง Test
  🐛 BugFound      — มี Bug, ส่งกลับ Dev
  ✅ Done          — QA Pass, เสร็จสมบูรณ์
  🚫 Blocked       — ติด Dependency หรือปัญหา

Priority:
  🔴 High    — ต้องทำก่อน
  🟡 Medium  — ทำหลัง High
  🟢 Low     — ทำเมื่อมีเวลา
```

---

## Sprint 1 — Project Setup & Infrastructure

| ID | Title | Assign | Priority | Status |
|---|---|---|---|---|
| TASK-001 | สร้าง Backend Solution (Clean Architecture) | Dev | 🔴 High | 🔄 InProgress |
| TASK-002 | ตั้งค่า EF Core + AppDbContext + Migrations | Dev | 🔴 High | 🔄 InProgress |
| TASK-003 | สร้าง Next.js Project + ติดตั้ง Dependencies | Dev | 🔴 High | 🔄 InProgress |
| TASK-004 | สร้าง docker-compose.yml (DB + Backend + Frontend) | Dev | 🟡 Medium | 🔄 InProgress |
| TASK-005 | ตั้งค่า Swagger UI + Global Exception Middleware | Dev | 🟡 Medium | 🔄 InProgress |
| TASK-006 | ตั้งค่า Tailwind Config + Layout Component | Dev | 🟡 Medium | 🔄 InProgress |

---

## Sprint 2 — Authentication System

| ID | Title | Assign | Priority | Status |
|---|---|---|---|---|
| TASK-007 | Backend: POST /api/auth/register | Dev | 🔴 High | 📋 Backlog |
| TASK-008 | Backend: POST /api/auth/login + JWT | Dev | 🔴 High | 📋 Backlog |
| TASK-009 | Backend: POST /api/auth/refresh | Dev | 🔴 High | 📋 Backlog |
| TASK-010 | Backend: POST /api/auth/logout | Dev | 🟡 Medium | 📋 Backlog |
| TASK-011 | Backend: JWT Middleware + Role Authorization | Dev | 🔴 High | 📋 Backlog |
| TASK-012 | Frontend: หน้า Login + Register | Dev | 🔴 High | 📋 Backlog |
| TASK-013 | Frontend: Auth Store (Zustand) + Protected Route | Dev | 🔴 High | 📋 Backlog |
| TASK-014 | Test: Auth API Endpoints (Unit + Integration) | Tester | 🔴 High | 📋 Backlog |
| TASK-015 | Test: Login/Register UI Components | Tester | 🟡 Medium | 📋 Backlog |

---

## Sprint 3 — Blog System

| ID | Title | Assign | Priority | Status |
|---|---|---|---|---|
| TASK-016 | Backend: Seed Categories + Tags | Dev | 🟡 Medium | 📋 Backlog |
| TASK-017 | Backend: GET /api/posts (List + Pagination) | Dev | 🔴 High | 📋 Backlog |
| TASK-018 | Backend: GET /api/posts/{slug} | Dev | 🔴 High | 📋 Backlog |
| TASK-019 | Backend: POST /api/posts (Create) | Dev | 🔴 High | 📋 Backlog |
| TASK-020 | Backend: PUT /api/posts/{id} (Update) | Dev | 🔴 High | 📋 Backlog |
| TASK-021 | Backend: DELETE /api/posts/{id} (Soft Delete) | Dev | 🟡 Medium | 📋 Backlog |
| TASK-022 | Backend: POST /api/posts/{id}/publish | Dev | 🟡 Medium | 📋 Backlog |
| TASK-023 | Frontend: หน้า Home + Blog List | Dev | 🔴 High | 📋 Backlog |
| TASK-024 | Frontend: หน้า Blog Detail (/blog/[slug]) | Dev | 🔴 High | 📋 Backlog |
| TASK-025 | Frontend: หน้า Post Editor (Create/Edit) | Dev | 🔴 High | 📋 Backlog |
| TASK-026 | Frontend: หน้า My Posts Dashboard | Dev | 🟡 Medium | 📋 Backlog |
| TASK-027 | Test: Blog API Endpoints | Tester | 🔴 High | 📋 Backlog |
| TASK-028 | Test: Blog UI Pages | Tester | 🟡 Medium | 📋 Backlog |

---

## Sprint 4 — Agent/Portfolio System

| ID | Title | Assign | Priority | Status |
|---|---|---|---|---|
| TASK-029 | Backend: POST /api/agents/apply | Dev | 🔴 High | 📋 Backlog |
| TASK-030 | Backend: GET /api/agents (List Active) | Dev | 🔴 High | 📋 Backlog |
| TASK-031 | Backend: GET /api/agents/{username} | Dev | 🔴 High | 📋 Backlog |
| TASK-032 | Backend: Portfolio CRUD | Dev | 🔴 High | 📋 Backlog |
| TASK-033 | Backend: POST /api/agents/{username}/contact | Dev | 🔴 High | 📋 Backlog |
| TASK-034 | Frontend: หน้า Agent Directory | Dev | 🔴 High | 📋 Backlog |
| TASK-035 | Frontend: หน้า Agent Profile + Contact Form | Dev | 🔴 High | 📋 Backlog |
| TASK-036 | Frontend: หน้า Portfolio Dashboard | Dev | 🟡 Medium | 📋 Backlog |
| TASK-037 | Test: Agent API Endpoints | Tester | 🔴 High | 📋 Backlog |
| TASK-038 | Test: Agent UI Pages | Tester | 🟡 Medium | 📋 Backlog |

---

## Sprint 5 — Admin + Deploy

| ID | Title | Assign | Priority | Status |
|---|---|---|---|---|
| TASK-039 | Backend: Admin User/Post/Agent APIs | Dev | 🟡 Medium | 📋 Backlog |
| TASK-040 | Backend: File Upload API | Dev | 🟡 Medium | 📋 Backlog |
| TASK-041 | Frontend: Admin Dashboard | Dev | 🟡 Medium | 📋 Backlog |
| TASK-042 | Frontend: SEO (Sitemap, OG Tags, 404) | Dev | 🟡 Medium | 📋 Backlog |
| TASK-043 | CI/CD: GitHub Actions (Frontend + Backend) | Dev | 🟡 Medium | 📋 Backlog |
| TASK-044 | Deploy: Production Environment Setup | Dev | 🟡 Medium | 📋 Backlog |
| TASK-045 | Test: Admin APIs + E2E Smoke Test | Tester | 🟡 Medium | 📋 Backlog |

---

## Completed ✅

_ยังไม่มี Task ที่เสร็จ — เพิ่งเริ่มต้น_

---

## Bug Tracker

| Bug ID | Task | Severity | Description | Status |
|---|---|---|---|---|
| — | — | — | — | — |

---

## Notes / Decisions

| วันที่ | บันทึก |
|---|---|
| 2026-03-06 | เริ่มต้น Sprint 1 — Setup Infrastructure |
| 2026-03-06 | Phase 1: Publish Post ทันที ไม่ต้อง Admin Approve |
| 2026-03-06 | Phase 1: Skip Email Verification (ทำ Phase 2) |
| 2026-03-06 | ใช้ PostgreSQL (Neon Free Tier) แทน SQL Server |
| 2026-03-06 | PM Assigned Sprint 1 (TASK-001~006) → Dev Agent |
| 2026-03-06 | Execution Order: 001 → 002+003 (parallel) → 004+005+006 |
