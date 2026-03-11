# API SPEC — API Specification Document
# Project: DevBlog Platform

**Version:** 1.0
**Date:** 2026-03-05
**Base URL:** `https://api.devblog.th` (Production) | `http://localhost:5000` (Dev)
**Format:** JSON
**Auth:** Bearer JWT Token

---

## 1. Global Headers

```
Content-Type: application/json
Accept: application/json
Authorization: Bearer {access_token}  ← Required สำหรับ Protected Endpoints
```

---

## 2. Standard Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "สำเร็จ"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "items": [ ... ],
    "total": 100,
    "page": 1,
    "pageSize": 10,
    "totalPages": 10
  }
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "ข้อมูลไม่ถูกต้อง",
    "details": [
      { "field": "email", "message": "รูปแบบ Email ไม่ถูกต้อง" }
    ]
  }
}
```

---

## 3. Authentication Endpoints (`/api/auth`)

### 3.1 Register

```
POST /api/auth/register
Auth: None
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "P@ssword123",
  "displayName": "John Doe"
}
```

**Validation:**
- `username`: 3-50 ตัวอักษร, a-z 0-9 _ เท่านั้น
- `email`: รูปแบบ Email ถูกต้อง
- `password`: 8+ ตัว, มีตัวพิมพ์ใหญ่ + ตัวเลข

**Response: 201 Created**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "username": "johndoe",
    "email": "john@example.com",
    "displayName": "John Doe",
    "role": "Reader"
  },
  "message": "สมัครสมาชิกสำเร็จ กรุณาตรวจสอบ Email เพื่อยืนยัน"
}
```

**Error Cases:**
| Code | Scenario |
|---|---|
| 409 | Email หรือ Username ซ้ำ |
| 400 | Input Validation Error |

---

### 3.2 Login

```
POST /api/auth/login
Auth: None
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "P@ssword123"
}
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "a1b2c3d4e5f6...",
    "expiresIn": 900,
    "user": {
      "id": "550e8400-...",
      "username": "johndoe",
      "email": "john@example.com",
      "displayName": "John Doe",
      "role": "Author",
      "avatarUrl": null
    }
  }
}
```

**Error Cases:**
| Code | Scenario |
|---|---|
| 401 | Email หรือ Password ผิด |
| 429 | Login ผิดเกิน 5 ครั้ง |
| 403 | Account ถูก Suspend |

---

### 3.3 Refresh Token

```
POST /api/auth/refresh
Auth: None
```

**Request Body:**
```json
{
  "refreshToken": "a1b2c3d4e5f6..."
}
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJ...",
    "refreshToken": "new_refresh_token...",
    "expiresIn": 900
  }
}
```

---

### 3.4 Logout

```
POST /api/auth/logout
Auth: Required
```

**Request Body:**
```json
{
  "refreshToken": "a1b2c3d4e5f6..."
}
```

**Response: 200 OK** — Revoke Refresh Token

---

### 3.5 Verify Email

```
GET /api/auth/verify-email?token={token}
Auth: None
```

**Response: 200 OK**
```json
{
  "success": true,
  "message": "ยืนยัน Email สำเร็จ"
}
```

---

### 3.6 Forgot Password

```
POST /api/auth/forgot-password
Auth: None
```

**Request Body:**
```json
{ "email": "john@example.com" }
```

**Response: 200 OK** (ไม่บอกว่า Email มีอยู่หรือไม่ — ป้องกัน Email Enumeration)

---

### 3.7 Reset Password

```
POST /api/auth/reset-password
Auth: None
```

**Request Body:**
```json
{
  "token": "reset_token...",
  "newPassword": "NewP@ssword123"
}
```

---

## 4. User Profile Endpoints (`/api/users`)

### 4.1 Get My Profile

```
GET /api/users/me
Auth: Required
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-...",
    "username": "johndoe",
    "email": "john@example.com",
    "displayName": "John Doe",
    "avatarUrl": "https://cdn.devblog.th/avatars/johndoe.jpg",
    "bio": "Full-Stack Developer",
    "role": "Author",
    "isEmailVerified": true,
    "createdAt": "2026-01-01T00:00:00Z"
  }
}
```

---

### 4.2 Update My Profile

```
PUT /api/users/me
Auth: Required
```

**Request Body:**
```json
{
  "displayName": "John Doe Updated",
  "bio": "Senior Full-Stack Developer",
  "avatarUrl": "https://..."
}
```

---

### 4.3 Get Public Profile

```
GET /api/users/{username}
Auth: None
```

Returns public info only (no email, no sensitive data)

---

## 5. Blog Post Endpoints (`/api/posts`)

### 5.1 List Published Posts

```
GET /api/posts
Auth: None
Query Params:
  page       = 1 (default)
  pageSize   = 10 (default, max 50)
  category   = "csharp-dotnet" (slug, optional)
  tag        = "nextjs" (slug, optional)
  search     = "keyword" (optional)
  sort       = "latest" | "popular" (default: latest)
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "id": "abc123...",
        "title": "เริ่มต้น C# สำหรับมือใหม่",
        "slug": "getting-started-csharp",
        "excerpt": "บทความนี้จะพาคุณเรียนรู้...",
        "coverImageUrl": "https://cdn.devblog.th/posts/cover.jpg",
        "readTimeMinutes": 5,
        "viewCount": 1234,
        "publishedAt": "2026-02-01T10:00:00Z",
        "author": {
          "username": "johndoe",
          "displayName": "John Doe",
          "avatarUrl": null
        },
        "category": {
          "name": "C# & .NET",
          "slug": "csharp-dotnet"
        },
        "tags": [
          { "name": "C#", "slug": "csharp" },
          { "name": "Beginner", "slug": "beginner" }
        ]
      }
    ],
    "total": 45,
    "page": 1,
    "pageSize": 10,
    "totalPages": 5
  }
}
```

---

### 5.2 Get Post by Slug

```
GET /api/posts/{slug}
Auth: None
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "id": "abc123...",
    "title": "เริ่มต้น C# สำหรับมือใหม่",
    "slug": "getting-started-csharp",
    "content": "# เริ่มต้น C#\n\n...",
    "excerpt": "...",
    "coverImageUrl": "...",
    "readTimeMinutes": 5,
    "viewCount": 1235,
    "metaTitle": "เริ่มต้น C# | DevBlog",
    "metaDescription": "...",
    "publishedAt": "2026-02-01T10:00:00Z",
    "author": { "username": "johndoe", "displayName": "John Doe" },
    "category": { "name": "C# & .NET", "slug": "csharp-dotnet" },
    "tags": [ ... ]
  }
}
```

Note: View count เพิ่มอัตโนมัติเมื่อ GET

---

### 5.3 Create Post

```
POST /api/posts
Auth: Required (Role: Author, Admin)
```

**Request Body:**
```json
{
  "title": "เริ่มต้น C# สำหรับมือใหม่",
  "content": "# เริ่มต้น C#\n\n...",
  "excerpt": "บทความนี้จะพาคุณเรียนรู้...",
  "coverImageUrl": "https://cdn.devblog.th/...",
  "categoryId": 1,
  "tagIds": [1, 3, 5],
  "status": "Draft",
  "metaTitle": "เริ่มต้น C# | DevBlog",
  "metaDescription": "..."
}
```

**Response: 201 Created**
```json
{
  "success": true,
  "data": {
    "id": "new-guid...",
    "slug": "getting-started-csharp",
    "status": "Draft"
  },
  "message": "บันทึก Draft สำเร็จ"
}
```

---

### 5.4 Update Post

```
PUT /api/posts/{id}
Auth: Required (Author เฉพาะของตัวเอง, Admin ทุก Post)
```

**Request Body:** เหมือน Create Post

---

### 5.5 Publish Post

```
POST /api/posts/{id}/publish
Auth: Required (Author เฉพาะของตัวเอง)
```

**Response: 200 OK** — เปลี่ยน Status เป็น Published (Phase 1) หรือ PendingReview (Phase 2)

---

### 5.6 Delete Post

```
DELETE /api/posts/{id}
Auth: Required (Author เฉพาะของตัวเอง, Admin ทุก Post)
```

**Response: 204 No Content** — Soft Delete

---

### 5.7 List My Posts (Author)

```
GET /api/posts/my
Auth: Required
Query: page, pageSize, status (optional)
```

---

## 6. Agent Endpoints (`/api/agents`)

### 6.1 List Active Agents

```
GET /api/agents
Auth: None
Query Params:
  page         = 1
  pageSize     = 12
  skill        = "C#" (optional)
  availability = "Available" (optional)
  sort         = "newest" | "rating" (default: newest)
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "items": [
      {
        "username": "janedoe",
        "displayName": "Jane Doe",
        "avatarUrl": "...",
        "headline": "Full-Stack Developer | C# & NextJS",
        "skills": ["C#", "NextJS", "SQL Server"],
        "hourlyRate": 500,
        "availability": "Available",
        "portfolioCount": 8
      }
    ],
    "total": 24,
    "page": 1,
    "pageSize": 12,
    "totalPages": 2
  }
}
```

---

### 6.2 Get Agent Profile

```
GET /api/agents/{username}
Auth: None
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "username": "janedoe",
    "displayName": "Jane Doe",
    "avatarUrl": "...",
    "headline": "Full-Stack Developer",
    "bio": "5 ปีประสบการณ์...",
    "skills": ["C#", "NextJS", "Azure"],
    "hourlyRate": 500,
    "minBudget": 10000,
    "availability": "Available",
    "githubUrl": "https://github.com/janedoe",
    "linkedinUrl": null,
    "websiteUrl": null,
    "portfolios": [
      {
        "id": "...",
        "title": "E-Commerce Platform",
        "description": "...",
        "thumbnailUrl": "...",
        "projectUrl": "https://demo.com",
        "techStack": ["C#", "React", "SQL Server"],
        "completedAt": "2025-12-01T00:00:00Z"
      }
    ]
  }
}
```

---

### 6.3 Apply as Agent

```
POST /api/agents/apply
Auth: Required (Role: Reader หรือ Author)
```

**Request Body:**
```json
{
  "headline": "Full-Stack Developer | C# & NextJS",
  "bio": "5 ปีประสบการณ์ด้าน Backend และ Frontend...",
  "skills": ["C#", "NextJS", "SQL Server", "Docker"],
  "hourlyRate": 500,
  "minBudget": 10000,
  "githubUrl": "https://github.com/janedoe",
  "linkedinUrl": "https://linkedin.com/in/janedoe"
}
```

**Response: 201 Created**
```json
{
  "success": true,
  "message": "ส่งคำขอสำเร็จ รอ Admin อนุมัติ (1-3 วันทำการ)"
}
```

**Error Cases:**
| Code | Scenario |
|---|---|
| 409 | มี Agent Profile อยู่แล้ว |
| 400 | Input Validation Error |

---

### 6.4 Add Portfolio Item

```
POST /api/agents/me/portfolios
Auth: Required (Role: Agent)
```

**Request Body:**
```json
{
  "title": "E-Commerce Platform",
  "description": "ระบบ E-Commerce สำหรับร้านค้าออนไลน์...",
  "thumbnailUrl": "https://cdn.devblog.th/portfolios/...",
  "projectUrl": "https://demo.example.com",
  "repositoryUrl": "https://github.com/janedoe/ecommerce",
  "techStack": ["C#", "React", "SQL Server", "Docker"],
  "completedAt": "2025-12-01"
}
```

**Response: 201 Created**

---

### 6.5 Update Portfolio Item

```
PUT /api/agents/me/portfolios/{portfolioId}
Auth: Required (Role: Agent, ของตัวเองเท่านั้น)
```

---

### 6.6 Delete Portfolio Item

```
DELETE /api/agents/me/portfolios/{portfolioId}
Auth: Required (Role: Agent)
```

---

### 6.7 Contact Agent (Send Lead)

```
POST /api/agents/{username}/contact
Auth: Required
```

**Request Body:**
```json
{
  "subject": "ต้องการพัฒนาระบบ E-Commerce",
  "message": "สวัสดีครับ ผมสนใจจ้างคุณพัฒนา...",
  "budget": "50,000 - 100,000 THB",
  "timeline": "2-3 เดือน"
}
```

**Response: 201 Created**
```json
{
  "success": true,
  "message": "ส่งข้อความสำเร็จ Agent จะติดต่อกลับภายใน 48 ชั่วโมง"
}
```

**Rate Limit:** 5 Leads ต่อ User ต่อวัน

---

## 7. Admin Endpoints (`/api/admin`)

### 7.1 List All Users

```
GET /api/admin/users
Auth: Required (Role: Admin)
Query: page, pageSize, role, search
```

---

### 7.2 Update User Role

```
PUT /api/admin/users/{id}/role
Auth: Required (Role: Admin)
```

**Request Body:**
```json
{ "role": "Author" }
```

---

### 7.3 List Posts for Review

```
GET /api/admin/posts
Auth: Required (Role: Admin)
Query: status=PendingReview
```

---

### 7.4 Approve/Reject Post

```
POST /api/admin/posts/{id}/approve
POST /api/admin/posts/{id}/reject
Auth: Required (Role: Admin)
```

**Request Body (Reject):**
```json
{ "reason": "เนื้อหาไม่เหมาะสม" }
```

---

### 7.5 List Agent Applications

```
GET /api/admin/agents
Auth: Required (Role: Admin)
Query: status=PendingApproval
```

---

### 7.6 Approve/Reject Agent

```
POST /api/admin/agents/{id}/approve
POST /api/admin/agents/{id}/reject
Auth: Required (Role: Admin)
```

**Request Body (Reject):**
```json
{ "reason": "Portfolio ไม่ครบถ้วน กรุณาเพิ่มผลงานอย่างน้อย 2 ชิ้น" }
```

---

## 8. File Upload Endpoints (`/api/files`)

### 8.1 Upload Image

```
POST /api/files/upload
Auth: Required
Content-Type: multipart/form-data
```

**Form Data:**
```
file: [binary file]
type: "avatar" | "post-cover" | "portfolio"
```

**Constraints:**
- Max Size: 5MB
- Allowed Types: jpg, jpeg, png, webp
- Auto-resize: 1200x630 สำหรับ post-cover

**Response: 200 OK**
```json
{
  "success": true,
  "data": {
    "url": "https://cdn.devblog.th/uploads/2026/03/abc123.webp",
    "filename": "abc123.webp",
    "size": 245760
  }
}
```

---

## 9. Category & Tag Endpoints

### 9.1 List Categories

```
GET /api/categories
Auth: None
```

**Response: 200 OK**
```json
{
  "success": true,
  "data": [
    { "id": 1, "name": "C# & .NET", "slug": "csharp-dotnet", "postCount": 15 },
    { "id": 2, "name": "Next.js", "slug": "nextjs", "postCount": 8 }
  ]
}
```

---

### 9.2 List Tags

```
GET /api/tags
Auth: None
Query: search (optional)
```

---

## 10. Rate Limiting Rules

| Endpoint Group | Limit |
|---|---|
| POST /api/auth/login | 10 requests / 15 min per IP |
| POST /api/auth/register | 5 requests / hour per IP |
| POST /api/agents/*/contact | 5 requests / day per User |
| POST /api/files/upload | 20 requests / hour per User |
| GET * (public) | 100 requests / min per IP |
| POST/PUT/DELETE * (auth) | 60 requests / min per User |

---

## 11. JWT Token Structure

### Access Token Payload
```json
{
  "sub": "550e8400-e29b-41d4-a716-446655440000",
  "username": "johndoe",
  "email": "john@example.com",
  "role": "Author",
  "iat": 1709600000,
  "exp": 1709600900
}
```

### Token Expiry
| Token | Duration | Storage |
|---|---|---|
| Access Token | 15 นาที | Memory (JavaScript variable) |
| Refresh Token | 7 วัน | HttpOnly Cookie |

**Security Note:** เก็บ Access Token ใน Memory เท่านั้น ห้ามเก็บใน localStorage (XSS Risk)
