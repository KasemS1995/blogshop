# PRD — Product Requirements Document
# Project: DevBlog Platform

**Version:** 1.0
**Date:** 2026-03-05
**Owner:** [Your Name]
**Status:** Draft

---

## 1. Executive Summary

DevBlog Platform คือเว็บไซต์ Blog สำหรับแชร์ความรู้ด้าน C#, .NET, NextJS และเทคโนโลยีที่เกี่ยวข้อง ควบคู่กับระบบ Freelancer Portfolio Showcase ที่ให้ Agent/Freelancer สามารถมาฝากผลงาน และเชื่อมต่อกับลูกค้าได้

**เป้าหมายหลัก:**
- สร้าง Content Platform เพื่อสอน/แชร์ความรู้ด้าน Tech
- หารายได้ผ่าน Ads และ Commission จาก Freelancer
- ฝึกทักษะ Full-Stack Development (C# .NET + NextJS)

---

## 2. Problem Statement

| ปัญหา | ผลกระทบ |
|---|---|
| ไม่มี Platform ภาษาไทยที่รวม Blog + Freelancer Portfolio ไว้ด้วยกัน | Developer ไทยต้องใช้หลาย Platform |
| Platform Freelance ทั่วไปมี Commission สูง | Freelancer เสียรายได้ |
| ขาดแหล่งเรียนรู้ C# .NET ภาษาไทยที่มีคุณภาพ | Community เล็ก |

---

## 3. Goals & Non-Goals

### Goals (สิ่งที่จะทำ)
- [x] ระบบ Blog — เขียน/อ่าน/ค้นหาบทความ
- [x] ระบบ Authentication — Login/Register ด้วย Email และ Social
- [x] ระบบ Agent/Freelancer — ฝากผลงาน Portfolio
- [x] ระบบ Ads — แสดงโฆษณาบน Blog
- [x] ระบบ Payment — รับเงิน Commission เมื่อลูกค้าติดต่อผ่าน Platform
- [x] Admin Dashboard — จัดการ Content และ User

### Non-Goals (สิ่งที่ไม่ทำในตอนนี้)
- Mobile App (ไม่ทำ — ใช้ Responsive Web แทน)
- Real-time Chat (Phase 3+)
- AI Content Generation (Phase 3+)
- Multi-language (เน้น TH/EN)

---

## 4. User Personas

### 4.1 Reader (ผู้อ่าน)
- **ใคร:** Developer ไทย อายุ 20-35 ปี
- **ต้องการ:** หาความรู้ด้าน C# / NextJS ภาษาไทย
- **Pain Point:** เนื้อหา EN ยาก, TH น้อยและไม่อัพเดท
- **Action:** อ่านบทความ, คอมเมนต์, แชร์

### 4.2 Author (ผู้เขียน)
- **ใคร:** Developer ที่อยากแชร์ความรู้ / สร้าง Personal Brand
- **ต้องการ:** Platform สำหรับ Blog ที่มี Traffic
- **Pain Point:** ทำเว็บเองยาก, Medium/Dev.to เป็น EN
- **Action:** เขียนบทความ, จัดการ Portfolio

### 4.3 Agent/Freelancer
- **ใคร:** Dev, Designer, PM ที่รับงาน Freelance
- **ต้องการ:** หาลูกค้าและแสดงผลงาน
- **Pain Point:** Upwork แพง, ไม่มี Platform TH คุณภาพดี
- **Action:** ลง Portfolio, รับ Lead จากลูกค้า

### 4.4 Admin
- **ใคร:** เจ้าของ Platform
- **ต้องการ:** จัดการ Content, User, Ads
- **Action:** Approve Portfolio, Manage Ads, Monitor Analytics

---

## 5. Features & Requirements

### 5.1 ระบบ Authentication (Phase 1)

| Feature | Priority | Description |
|---|---|---|
| Register ด้วย Email/Password | Must | Validation + Email Verify |
| Login ด้วย Email/Password | Must | JWT Token |
| Login ด้วย Google OAuth | Should | Social Login |
| Refresh Token | Must | Auto-renew session |
| Forgot Password | Should | Email reset link |
| Role Management | Must | Admin, Author, Agent, Reader |

**Business Rules:**
- Password ต้องมีอย่างน้อย 8 ตัวอักษร, 1 ตัวพิมพ์ใหญ่, 1 ตัวเลข
- JWT Access Token หมดอายุใน 15 นาที
- Refresh Token หมดอายุใน 7 วัน
- Account ถูก Lock หลัง Login ผิด 5 ครั้งภายใน 15 นาที

### 5.2 ระบบ Blog (Phase 1)

| Feature | Priority | Description |
|---|---|---|
| Create Post | Must | Rich Text Editor (MDX) |
| Read Post | Must | Public, ไม่ต้อง Login |
| Update Post | Must | Author/Admin เท่านั้น |
| Delete Post | Must | Soft Delete |
| Categories & Tags | Must | หมวดหมู่และ Tag |
| Search | Should | Full-text Search |
| SEO Meta | Must | OG Tags, Sitemap |
| Draft / Publish | Must | Save as Draft |
| Reading Time | Could | Estimate อัตโนมัติ |
| View Count | Should | Track การอ่าน |
| Code Highlighting | Must | Syntax Highlight สำหรับ Blog Tech |

**Business Rules:**
- Post ต้องผ่าน Approve โดย Admin ก่อน Publish (Phase 2)
- Author สามารถ Edit Post ตัวเองได้เท่านั้น
- Soft Delete — ไม่ลบข้อมูลจริง

### 5.3 ระบบ Agent/Freelancer Portfolio (Phase 1)

| Feature | Priority | Description |
|---|---|---|
| สมัครเป็น Agent | Must | กรอก Profile + Portfolio |
| ลง Portfolio Project | Must | รูป, คำอธิบาย, Tech Stack |
| แสดง Portfolio Page | Must | Public Profile Page |
| Contact Form | Must | ลูกค้าติดต่อผ่าน Form |
| Skill Tags | Should | แสดง Skill ที่ถนัด |
| Availability Status | Should | Available / Busy |

**Business Rules:**
- Agent ต้อง Approve โดย Admin ก่อนแสดงผล
- ลูกค้า Contact ผ่าน Platform (ไม่แสดง Email โดยตรง)
- Portfolio Project มีได้สูงสุด 20 ชิ้น (Phase 1)

### 5.4 ระบบ Ads (Phase 2)

| Feature | Priority | Description |
|---|---|---|
| Banner Ads | Must | Display บน Blog Page |
| Sidebar Ads | Should | ด้านข้าง Content |
| Google AdSense | Should | Integrate AdSense |
| Custom Ads | Could | รับโฆษณาโดยตรง |

### 5.5 ระบบ Payment (Phase 2)

| Feature | Priority | Description |
|---|---|---|
| Agent Subscription | Should | Agent จ่ายรายเดือน/ปี |
| Lead Fee | Could | คิดเงินเมื่อลูกค้า Contact |
| PromptPay / Credit Card | Must | ช่องทางชำระ |
| Invoice | Should | ออก Invoice อัตโนมัติ |

### 5.6 Admin Dashboard (Phase 1 - Basic)

| Feature | Priority | Description |
|---|---|---|
| User Management | Must | CRUD User, เปลี่ยน Role |
| Post Management | Must | Approve/Reject, View All |
| Agent Management | Must | Approve/Reject Agent |
| Basic Analytics | Should | View Count, User Count |

---

## 6. Non-Functional Requirements

### 6.1 Performance
- Page Load Time < 2 วินาที (LCP)
- API Response Time < 500ms (95th percentile)
- รองรับ 1,000 Concurrent Users (Phase 1)
- รองรับ 10,000 Concurrent Users (Phase 2 — ต้องเพิ่ม Cache)

### 6.2 Security
- HTTPS บังคับ
- JWT Authentication
- CORS Policy เข้มงวด
- Rate Limiting ทุก API Endpoint
- SQL Injection Prevention (ORM)
- XSS Prevention (Sanitize Input)
- OWASP Top 10 Compliance

### 6.3 Availability
- Uptime SLA 99% (Phase 1)
- Graceful Degradation — ถ้า Backend ล่ม Frontend ยังแสดงผล Cache ได้

### 6.4 Scalability
- Microservice-Ready Architecture
- Stateless API (รองรับ Horizontal Scale)
- Database Connection Pool

### 6.5 SEO
- Server-Side Rendering (NextJS SSR/SSG)
- Structured Data (JSON-LD)
- Sitemap.xml อัตโนมัติ
- Open Graph / Twitter Card

---

## 7. Tech Stack Summary

| Layer | Technology | Reason |
|---|---|---|
| Frontend | Next.js 14+ (App Router) | SSR/SSG, SEO ดี |
| Styling | Tailwind CSS | Rapid UI, Utility-first |
| Backend | ASP.NET Core 8 | Type-safe, Performance สูง |
| ORM | Entity Framework Core | Code-first, Migration |
| Database | SQL Server / PostgreSQL | Relational, ACID |
| Auth | JWT + Refresh Token | Stateless, Secure |
| File Storage | Azure Blob / Cloudflare R2 | รูปภาพ Portfolio |
| Deployment | Docker + Docker Compose | Portable, Isolated |
| CI/CD | GitHub Actions | Auto Deploy |

---

## 8. Success Metrics

| Metric | Phase 1 Target | Phase 2 Target |
|---|---|---|
| Blog Posts | 20 Posts | 200 Posts |
| Registered Users | 100 | 1,000 |
| Registered Agents | 10 | 100 |
| Monthly Page Views | 1,000 | 50,000 |
| Monthly Revenue | 0 บาท | 5,000 บาท |

---

## 9. Risks & Mitigation

| Risk | Probability | Impact | Mitigation |
|---|---|---|---|
| Traffic น้อยในช่วงแรก | High | Medium | SEO + Social Media |
| Security Breach | Low | High | Security Audit, OWASP |
| Payment System ซับซ้อน | Medium | Medium | Phase 2, ใช้ 3rd party |
| Agent ไม่สมัคร | Medium | High | เชิญ Agent โดยตรงก่อน |
| Scale ไม่ทัน | Low | High | Design for Scale ตั้งแต่ต้น |

---

## 10. Glossary

| Term | ความหมาย |
|---|---|
| Agent | Freelancer ที่ลงทะเบียนและฝากผลงานบน Platform |
| Portfolio | ผลงาน Project ที่ Agent แสดงบน Profile |
| Lead | การติดต่อจากลูกค้าถึง Agent ผ่าน Platform |
| Post | บทความ Blog |
| Draft | บทความที่ยังไม่ Publish |
| Soft Delete | การลบที่ซ่อนข้อมูล ไม่ลบจริง |
