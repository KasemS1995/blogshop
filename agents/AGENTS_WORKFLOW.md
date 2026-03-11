# AGENTS WORKFLOW — How to Use the 3-Agent System

**Project:** DevBlog Platform
**Agents:** PM Agent | Dev Agent | Tester Agent

---

## Overview

```
┌─────────────────────────────────────────────────────┐
│                    YOU (Owner)                       │
│              บอก Goal / Priority                     │
└──────────────────────┬──────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────┐
│                  PM AGENT                            │
│  • อ่าน docs/ และ TASKS.md                          │
│  • แบ่งงาน Sprint → Tasks                           │
│  • Assign ให้ Dev และ Tester                        │
│  • ติดตามความคืบหน้า                                │
│  • รายงานคุณ                                        │
└─────┬───────────────────────────────┬───────────────┘
      │ Assign Task                   │ Assign Test Task
      ▼                               ▼
┌───────────────┐             ┌──────────────────────┐
│   DEV AGENT   │             │     TESTER AGENT      │
│  • เขียนโค้ด  │ ──Done──►  │  • เขียน Unit Test    │
│  • ตาม Spec   │             │  • รัน Integration    │
│  • Report PM  │             │  • รายงาน Bug         │
└───────────────┘             │  • Report PM          │
                               └──────────────────────┘
```

---

## วิธีใช้งาน (Quick Start)

### Step 1 — เรียก PM ให้วางแผน
```
พิมพ์ใน Claude Code:
"@pm-agent อ่าน docs/PHASE_PLAN.md แล้ว assign TASK-001 ถึง TASK-006 ให้ Dev ทำ Sprint 1"
```

หรือเปิด `pm-agent.md` แล้ว paste เป็น System Prompt ก่อน Task

---

### Step 2 — เรียก Dev ให้ทำงาน
```
พิมพ์ใน Claude Code:
"@dev-agent ทำ TASK-001: สร้าง Backend Solution ตาม docs/ARCHITECTURE.md"
```

Dev จะ:
1. อ่านไฟล์ที่เกี่ยวข้อง
2. เขียนโค้ด
3. รายงาน Done พร้อมบอก Files ที่แก้

---

### Step 3 — เรียก Tester ให้ Test
```
พิมพ์ใน Claude Code:
"@tester-agent ทำ TASK-014: Test Auth API ที่ Dev เพิ่งทำเสร็จ"
```

Tester จะ:
1. อ่านโค้ดที่ Dev เขียน
2. เขียน Tests
3. รัน Tests
4. Report ผลลัพธ์

---

### Step 4 — เรียก PM ให้สรุป
```
"@pm-agent สรุปสถานะ Sprint 1 ให้หน่อย"
```

---

## วิธี Invoke แต่ละ Agent ใน Claude Code

### Option A — ใส่ Role ในคำสั่ง
```
บอกบทบาทตอนต้น:

"คุณคือ PM Agent ของโปรเจค DevBlog
อ่าน agents/pm-agent.md เพื่อเข้าใจ Role ของคุณ
แล้วทำ: [งานที่ต้องการ]"
```

### Option B — Spawn Subagent (Task Tool)
เมื่อใช้ Claude Code ที่รองรับ Subagents:
```
Task tool → subagent_type: general-purpose
prompt: [เนื้อหาจาก pm-agent.md] + [งานที่ต้องการ]
```

### Option C — Sequential Workflow
```bash
# 1. PM วางแผน
claude "Read agents/pm-agent.md. Then assign tasks for Sprint 1 by updating TASKS.md"

# 2. Dev implement
claude "Read agents/dev-agent.md. Implement TASK-001 as described in TASKS.md"

# 3. Tester test
claude "Read agents/tester-agent.md. Test TASK-001 implementation, write tests in backend/Tests/"

# 4. PM review
claude "Read agents/pm-agent.md. Review Sprint 1 progress and update TASKS.md"
```

---

## Communication Protocol

### PM → Dev
PM อัปเดต TASKS.md → บอก Task ID ที่ Assign → Dev อ่าน Task จาก TASKS.md

### Dev → PM
Dev รายงานใน format จาก dev-agent.md → PM อัปเดต TASKS.md Status

### PM → Tester
PM บอก Task ID ที่ Dev Done → Tester อ่าน Dev Done Report → Test

### Tester → PM
Tester รายงาน Test Report → PM อัปเดต Status → ถ้า Fail ส่งกลับ Dev

---

## Workflow Diagram (Full Cycle)

```
PM อ่าน PHASE_PLAN.md
       │
       ▼
PM เขียน Tasks ลงใน TASKS.md (Status: Backlog)
       │
       ▼
PM Assign Task ให้ Dev (Status: InProgress)
       │
       ▼
Dev อ่าน Task + Context Files
       │
       ▼
Dev เขียนโค้ด
       │
    ┌──┴──┐
    │ Done?│
    └──┬──┘
       │ Yes
       ▼
Dev Report PM (Status: ReadyForTest)
       │
       ▼
PM Assign Test Task ให้ Tester (Status: Testing)
       │
       ▼
Tester เขียน Tests + รัน
       │
    ┌──┴──┐
    │Pass? │
    └──┬──┘
       │                    │ No
       │ Yes                ▼
       │         Tester Report Bug
       │                    │
       │         PM ส่งกลับ Dev (Status: BugFound)
       │                    │
       │         Dev แก้ Bug ── [loop back]
       │
       ▼
PM Mark Done ✅ (Status: Done)
       │
       ▼
       ├── ยังมี Task ใน Sprint? → กลับไปที่ Assign
       └── Sprint ครบ? → Report สรุปให้ User
```

---

## TASKS.md Status Flow

```
📋 Backlog
    │ PM Assign to Dev
    ▼
🔄 InProgress
    │ Dev Done
    ▼
🧪 ReadyForTest
    │ PM Assign to Tester
    ▼
🔍 Testing
    │                │ Bug Found
    │ Pass           ▼
    │           🐛 BugFound
    │                │ Dev Fixed
    │                └──► 🔍 Testing (re-test)
    ▼
✅ Done
```

---

## Tips

1. **เริ่มทีละ Sprint** — ไม่ต้องทำทุก Task พร้อมกัน
2. **PM คุม TASKS.md** — เป็น Single Source of Truth
3. **Dev อ่านก่อนเขียนเสมอ** — ห้ามเดา
4. **Tester test Sad Path ด้วย** — Happy Path อย่างเดียวไม่พอ
5. **ถ้า Blocked แจ้ง PM ทันที** — ไม่งมคนเดียว

---

## File Structure

```
devblog/
├── agents/
│   ├── AGENTS_WORKFLOW.md  ← คุณอยู่ที่นี่
│   ├── pm-agent.md         ← PM Role + Instructions
│   ├── dev-agent.md        ← Dev Role + Standards
│   └── tester-agent.md     ← Tester Role + Test Patterns
│
├── TASKS.md                ← Sprint Board (PM เป็นคนดูแล)
│
└── docs/
    ├── PRD.md
    ├── ARCHITECTURE.md
    ├── DATABASE.md
    ├── API_SPEC.md
    └── PHASE_PLAN.md
```
