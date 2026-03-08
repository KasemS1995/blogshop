# Simple Blog

A full-stack blog application built with Next.js (frontend) and ASP.NET Core (backend).

## Tech Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: ASP.NET Core Web API (C#)
- **Styling**: Tailwind CSS

## Project Structure

```
.
├── backend/
│   └── BlogApi/              # ASP.NET Core Web API
│       ├── Program.cs        # API endpoints & in-memory storage
│       └── BlogApi.csproj
├── frontend/                  # Next.js application
│   ├── src/
│   │   └── app/
│   │       ├── page.tsx      # Home page (list posts)
│   │       ├── layout.tsx    # Root layout with navigation
│   │       ├── new/
│   │       │   └── page.tsx  # Create new post
│   │       └── posts/
│   │           └── [id]/
│   │               └── page.tsx  # Post detail page
│   ├── next.config.ts
│   └── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [.NET SDK 8.0+](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)

### Run the Backend

```bash
cd backend/BlogApi
dotnet run
```

The API will be available at `http://localhost:5000`

**API Endpoints:**
- `GET /api/posts` - List all posts
- `GET /api/posts/{id}` - Get a single post
- `POST /api/posts` - Create a new post
- `DELETE /api/posts/{id}` - Delete a post

### Run the Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

## Features

- View all blog posts on the home page
- Read individual posts with full content
- Create new posts with title, author, summary, and content
- Responsive design with Tailwind CSS
- Clean, modern UI

## Sample Data

The backend comes with 3 sample posts pre-loaded:
1. Getting Started with Next.js
2. Building APIs with ASP.NET Core
3. Styling with Tailwind CSS
