# Nyaya Saarathi
### Making Legal Assistance More Accessible

Nyaya Saarathi is an AI-powered legal technology platform designed primarily for users in India.

The platform aims to connect individuals with legal professionals and provide accessible legal information through an AI-powered legal assistance chatbot.

---

# 1. Project Overview

## Problem Statement

Many individuals face difficulties accessing legal information and finding suitable legal professionals. Legal procedures, documentation and legal terminology can also be difficult to understand.

Nyaya Saarathi aims to reduce these difficulties through a centralized digital platform for legal information, professional connections and AI-assisted guidance.

## Main Objectives

- Make legal information more accessible.
- Connect individuals with legal professionals.
- Provide an AI-powered legal assistance chatbot.
- Simplify access to legal resources.
- Support document-based legal assistance in future development phases.
- Build a secure and user-friendly legal technology platform.

## Target Users

1. **Individuals:** People who need legal information or assistance.
2. **Advocates / Legal Professionals:** Professionals who want to connect with individuals seeking legal assistance.
3. **Guest Users:** Visitors who can explore the website and use limited chatbot functionality.

---

# 2. Main Features

## Public Website
- Landing Page
- About Us
- Services
- How It Works
- Resources
- Contact Us
- Responsive Navbar and Footer

## Authentication
- Login
- Account Type Selection
- Individual Registration
- Advocate Registration
- Form Validation
- Password Visibility
- Forgot Password

## AI Legal Assistance
- Guest Mini Chatbot
- Chat Interface
- AI-Powered Responses
- Future RAG-Based Legal Information Retrieval
- Future Document Processing and Analysis

## Future Features
- Individual Dashboard
- Advocate Dashboard
- Legal Professional Verification
- Document Upload and Processing
- AI-Assisted Legal Document Analysis
- Secure User Data Management
- Real-Time Communication

**Important:** AI responses are intended to provide legal information and assistance, not replace professional legal advice or establish an advocate-client relationship.

---

# 3. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, TypeScript |
| Styling | Tailwind CSS |
| UI Components | shadcn/ui |
| Icons | Lucide React |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | Row Level Security |
| Storage | Supabase Storage |
| Realtime | Supabase Realtime |
| Vector Database | Supabase pgvector |
| AI Backend | Python, FastAPI |
| Data Validation | Pydantic |
| AI Architecture | RAG, Embeddings |
| Document Processing | PyMuPDF, Tesseract OCR |
| Package Manager | pnpm |
| Version Control | Git, GitHub |
| Frontend Deployment | Vercel |
| AI Deployment | Render / Railway |
| Testing | Playwright, Vitest, Pytest |

---

# 4. Project Folder Structure

```text
nyaya-saarathi/
│
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   ├── app/
│   │   │   ├── (public)/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── about/page.tsx
│   │   │   │   ├── services/page.tsx
│   │   │   │   ├── how-it-works/page.tsx
│   │   │   │   ├── resources/page.tsx
│   │   │   │   └── contact/page.tsx
│   │   │   │
│   │   │   ├── (auth)/
│   │   │   │   ├── login/page.tsx
│   │   │   │   └── register/
│   │   │   │       ├── page.tsx
│   │   │   │       ├── individual/page.tsx
│   │   │   │       └── advocate/page.tsx
│   │   │   │
│   │   │   ├── api/
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   ├── advocates/
│   │   │   │   └── chatbot/
│   │   │   │
│   │   │   ├── layout.tsx
│   │   │   ├── globals.css
│   │   │   └── not-found.tsx
│   │   │
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── common/
│   │   │   │   ├── navbar.tsx
│   │   │   │   ├── footer.tsx
│   │   │   │   └── logo.tsx
│   │   │   ├── layout/
│   │   │   └── chatbot/
│   │   │       ├── chat-window.tsx
│   │   │       ├── chat-input.tsx
│   │   │       └── chat-message.tsx
│   │   │
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   ├── actions/
│   │   │   │   ├── schemas/
│   │   │   │   └── types/
│   │   │   ├── landing/
│   │   │   │   └── components/
│   │   │   └── chatbot/
│   │   │       ├── components/
│   │   │       ├── services/
│   │   │       └── types/
│   │   │
│   │   ├── lib/
│   │   │   ├── supabase/
│   │   │   │   ├── client.ts
│   │   │   │   └── server.ts
│   │   │   ├── validations/
│   │   │   └── utils.ts
│   │   │
│   │   ├── hooks/
│   │   ├── types/
│   │   ├── config/
│   │   └── middleware.ts
│   │
│   ├── components.json
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── ai-service/
│   ├── app/
│   │   ├── main.py
│   │   ├── api/
│   │   │   └── routes/
│   │   │       └── chatbot.py
│   │   ├── schemas/
│   │   │   └── chat_schema.py
│   │   ├── services/
│   │   │   └── chat_service.py
│   │   ├── rag/
│   │   │   ├── embeddings.py
│   │   │   ├── retrieval.py
│   │   │   └── pipeline.py
│   │   ├── document_processing/
│   │   │   ├── pdf_extractor.py
│   │   │   └── ocr.py
│   │   ├── core/
│   │   │   └── config.py
│   │   └── utils/
│   │
│   ├── tests/
│   ├── requirements.txt
│   └── Dockerfile
│
├── supabase/
│   ├── migrations/
│   ├── seed.sql
│   └── config.toml
│
├── tests/
│   ├── e2e/
│   ├── unit/
│   └── integration/
│
├── docs/
│   ├── PRD.md
│   ├── modules.md
│   ├── ARCHITECTURE.md
│   ├── FeatureDevelopment.md
│   ├── database-schema.md
│   ├── api-documentation.md
│   └── development-guidelines.md
│
├── .gitignore
├── .env.example
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

---

# 5. Team Responsibilities

| Member | Role | Main Responsibility |
|---|---|---|
| M1 | Full Stack Intern | Login and Registration |
| M2 | Full Stack Intern | Public Website |
| M3 | AI/ML Intern | AI Chatbot |

### Member 1 – Authentication
- Login Page
- Account Type Selection
- Individual Registration
- Advocate Registration
- Form Validation
- Password Visibility
- Registration Navigation

### Member 2 – Public Website
- Landing Page
- Navbar
- Footer
- About Us
- Services
- How It Works
- Resources
- Contact Us
- Responsive Design

### Member 3 – AI/ML Chatbot
- Guest Mini Chatbot UI
- Chat Window
- Chat Message Interface
- Chat Input
- FastAPI Backend
- Pydantic Schemas
- Basic AI Response Integration
- Future RAG Implementation

---

# 6. Prerequisites – Install Required Software

Install these tools before starting development.

## 6.1 Install Node.js

Download: https://nodejs.org/

Use an LTS release compatible with the Next.js version.

Verify:

```bash
node -v
npm -v
```

## 6.2 Install pnpm

```bash
npm install -g pnpm
```

Verify:

```bash
pnpm -v
```

## 6.3 Install Git

Download: https://git-scm.com/

Verify:

```bash
git --version
```

## 6.4 Install Python

Download: https://www.python.org/downloads/

Verify:

```bash
python --version
```

On Linux:

```bash
python3 --version
```

## 6.5 Install Google Antigravity IDE

Download: https://antigravity.google/download

Steps:

1. Download the installer.
2. Install Antigravity.
3. Open the IDE.
4. Sign in.
5. Complete initial setup.
6. Open the Nyaya Saarathi root project folder.

Documentation: https://antigravity.google/docs/getting-started/

---

# 7. First-Time Project Setup

Follow these steps before any member starts development.

## Step 1 – Clone the Repository

If the project is already on GitHub:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd nyaya-saarathi
```

Replace the placeholder with the actual repository URL.

If you already have the project folder, open that folder instead of cloning it again.

## Step 2 – Open in Antigravity

1. Launch Antigravity.
2. Select Open Folder.
3. Choose the `nyaya-saarathi` root directory.
4. Open the Agent panel.
5. Allow workspace access only if you trust the project.
6. Read the README and documentation.

**Important:** Open the root folder, not just `frontend`. This allows the AI to understand the frontend, Python AI service, documentation and complete architecture.

## Step 3 – Install Frontend Dependencies

Open the terminal:

```bash
cd frontend
pnpm install
```

## Step 4 – Prepare the Python Environment

Open another terminal:

```bash
cd ai-service
```

Windows:

```bash
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Linux:

```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

This step requires a valid `requirements.txt`.

## Step 5 – Environment Configuration

Use `.env.example` as a template.

When Supabase integration begins, create:

`frontend/.env.local`

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Add real values from your Supabase project. Never commit credentials.

---

# 8. Initial Antigravity AI Context Prompt

Before asking the AI to develop anything, send it this prompt.

```text
You are working as a Senior Full Stack Developer and AI/ML
Engineer on a project named NYAYA SAARATHI.

PROJECT:
Nyaya Saarathi is an AI-powered legal technology platform
designed primarily for users in India.

PURPOSE:
Connect individuals with legal professionals and provide
accessible legal information through an AI-powered chatbot.

TARGET USERS:
1. Individuals
2. Advocates and legal professionals
3. Guest visitors

CORE FEATURES:

PUBLIC WEBSITE:
- Landing
- About Us
- Services
- How It Works
- Resources
- Contact Us

AUTHENTICATION:
- Login
- Account Selection
- Individual Registration
- Advocate Registration

AI CHATBOT:
- Guest Mini Chatbot
- Chat Interface
- FastAPI Backend
- AI Response Integration
- Future RAG and Document Processing

TECHNOLOGY:
Frontend: Next.js, TypeScript, Tailwind CSS
UI: shadcn/ui, Lucide React
Backend: Next.js API Routes
Database: Supabase PostgreSQL
Authentication: Supabase Auth
Authorization: Supabase RLS
AI Backend: Python, FastAPI, Pydantic
AI: RAG, Embeddings, Supabase pgvector
Documents: PyMuPDF, Tesseract OCR
Package Manager: pnpm
Testing: Playwright, Vitest, Pytest

TEAM:
M1: Full Stack – Authentication
M2: Full Stack – Public Website
M3: AI/ML – Chatbot

DEVELOPMENT RULES:

1. Inspect existing files before making changes.
2. Read README.md and docs/.
3. Follow the existing project structure.
4. Do not duplicate components.
5. Use reusable and maintainable code.
6. Use TypeScript for frontend.
7. Do not overwrite other members' work.
8. Do not change shared files without coordination.
9. Do not invent backend functionality.
10. Do not expose API keys or credentials.
11. Explain files created and modified.
12. Run appropriate checks after implementation.
13. Report errors honestly.
14. Work only on the feature requested.

LEGAL REQUIREMENTS:
Do not invent Indian laws, legal citations or court judgments.
Clearly distinguish legal information from professional legal advice.
Communicate uncertainty when reliable legal information is unavailable.

FIRST TASK:

1. Inspect the complete repository.
2. Read the README and documentation.
3. Understand the project and team responsibilities.
4. Identify existing and missing files.
5. Report the current project status.
6. Do not modify any files yet.
7. Wait for my next instruction.
```

---

# 9. Member-wise Step-by-Step Development Guide

Each member must follow their own development sequence.

**Common rule:** Every member must work on their assigned files and coordinate changes to shared files.

## M1 – Full Stack Intern: Login and Registration

<badge color="success">M1</badge>

### Responsibility

Develop all authentication-related frontend pages.

### Step 1 – Prepare the Environment

Install:
- Node.js
- pnpm
- Git
- Antigravity IDE

Open the root `nyaya-saarathi` project in Antigravity.

Open the terminal:

```bash
cd frontend
pnpm install
```

### Step 2 – Create Your Git Branch

```bash
git switch -c feature/auth
```

### Step 3 – Inspect Your Assigned Files

Your main working directories:

```text
frontend/src/app/(auth)/
frontend/src/features/auth/
```

First ask Antigravity to inspect the existing authentication files.

### Step 4 – Develop the Login Page

Edit:

```text
frontend/src/app/(auth)/login/page.tsx
```

Create reusable components inside:

```text
frontend/src/features/auth/components/
```

Login page requirements:
- Email field
- Password field
- Show/Hide password
- Remember Me
- Forgot Password
- Sign In button
- Create Account link

Design:
- Centered login card
- Light theme
- Professional judiciary-inspired appearance
- Responsive design
- No split-screen promotional panel

### Step 5 – Develop Account Type Selection

Edit:

```text
frontend/src/app/(auth)/register/page.tsx
```

Show two account options:
- Individual
- Advocate / Legal Professional

Connect each option to its correct registration page.

### Step 6 – Develop Individual Registration

Edit:

```text
frontend/src/app/(auth)/register/individual/page.tsx
```

Required fields:
- Full Name
- Email
- Mobile Number
- Password
- Confirm Password
- Terms and Privacy checkbox

Implement:
- Required field validation
- Email validation
- Password validation
- Confirm password matching
- Password visibility

### Step 7 – Develop Advocate Registration

Edit:

```text
frontend/src/app/(auth)/register/advocate/page.tsx
```

Required fields:
- Full Name
- Email
- Mobile Number
- Password
- Confirm Password
- Professional Category
- Professional Identification Number
- Terms and Privacy checkbox

Professional categories:
1. Licensed Lawyer / Advocate
2. Retired Judge / Senior Legal Advisor
3. Law Professor / Legal Researcher
4. Certified Legal Aid Volunteer
5. NGO Legal Services

Change the professional ID label based on the selected category.

Do not implement automatic professional verification at initial registration.

### Step 8 – Create Validation Schemas

Edit or create:

```text
frontend/src/features/auth/schemas/
```

Use a consistent validation approach. If Zod is selected, install it through the project package manager and reuse the schemas in the forms.

### Step 9 – Test Your Work

Run:

```bash
cd frontend
pnpm dev
```

Open:

```text
http://localhost:3000/login
http://localhost:3000/register
http://localhost:3000/register/individual
http://localhost:3000/register/advocate
```

Test:
- All pages load.
- Navigation works.
- Required fields show errors.
- Password visibility works.
- Confirm Password validation works.
- Mobile layout works.
- No console errors.

Run the configured checks:

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

If `lint` is not configured, inspect `package.json` and use the available lint script. Fix errors before submitting.

### Step 10 – Commit Your Work

```bash
git status
git add frontend/src/app
git add frontend/src/features/auth
git commit -m "feat: implement authentication pages"
git push -u origin feature/auth
```

Submit a Pull Request for review.

---

## M2 – Full Stack Intern: Public Website

<badge color="success">M2</badge>

### Responsibility

Develop the complete public-facing Nyaya Saarathi website.

### Step 1 – Prepare the Environment

Install:
- Node.js
- pnpm
- Git
- Antigravity IDE

Open the root project in Antigravity.

Install dependencies:

```bash
cd frontend
pnpm install
```

### Step 2 – Create Your Git Branch

```bash
git switch -c feature/public-website
```

### Step 3 – Inspect Your Assigned Files

Main working directories:

```text
frontend/src/app/(public)/
frontend/src/components/common/
frontend/src/features/landing/
frontend/public/
```

### Step 4 – Develop the Shared Logo

Edit:

```text
frontend/src/components/common/logo.tsx
```

Requirements:
- Nyaya Saarathi logo
- Brand text
- Consistent sizing
- Responsive layout

Coordinate the logo design with the team.

### Step 5 – Develop the Navbar

Edit:

```text
frontend/src/components/common/navbar.tsx
```

Navbar content:
- Logo + Nyaya Saarathi
- Home
- About Us
- Services
- How It Works
- Resources
- Contact Us
- Get Started

Requirements:
- Responsive desktop navigation
- Mobile navigation menu
- Correct page links
- Consistent styling

### Step 6 – Develop the Landing Page

Edit:

```text
frontend/src/app/(public)/page.tsx
```

Use reusable sections inside:

```text
frontend/src/features/landing/components/
```

Suggested sections:
1. Hero Section
2. About Nyaya Saarathi
3. Services Overview
4. How It Works
5. Why Choose Us
6. Call to Action
7. Footer

Keep the design professional and easy to understand.

### Step 7 – Develop About Us

Edit:

```text
frontend/src/app/(public)/about/page.tsx
```

Include:
- Project Introduction
- Mission
- Vision
- Objectives
- Platform Purpose

### Step 8 – Develop Services

Edit:

```text
frontend/src/app/(public)/services/page.tsx
```

Include:
- Legal Information
- Professional Connectivity
- AI Legal Assistance
- Future Document Assistance

Do not claim that future features are already available.

### Step 9 – Develop How It Works

Edit:

```text
frontend/src/app/(public)/how-it-works/page.tsx
```

Explain the user journey:
1. Visit the platform.
2. Create an account.
3. Select the required service.
4. Connect with legal assistance.
5. Use available AI assistance.

### Step 10 – Develop Resources

Edit:

```text
frontend/src/app/(public)/resources/page.tsx
```

Include relevant legal information resources and educational content.

Use verified sources for legal information.

### Step 11 – Develop Contact Us

Edit:

```text
frontend/src/app/(public)/contact/page.tsx
```

Include:
- Contact information
- Contact form
- Form validation
- Submission feedback

Do not invent actual contact details.

### Step 12 – Develop Footer

Edit:

```text
frontend/src/components/common/footer.tsx
```

Include:
- Logo
- Short description
- Navigation links
- Contact section
- Privacy Policy
- Terms and Conditions
- Copyright information

### Step 13 – Test Your Work

Start the server:

```bash
cd frontend
pnpm dev
```

Test these URLs:

```text
http://localhost:3000/
http://localhost:3000/about
http://localhost:3000/services
http://localhost:3000/how-it-works
http://localhost:3000/resources
http://localhost:3000/contact
```

Check:
- Navbar links
- Footer links
- Page navigation
- Responsive design
- Image loading
- Mobile menu
- Contact form validation
- Browser console errors

Run:

```bash
pnpm exec tsc --noEmit
pnpm lint
pnpm build
```

### Step 14 – Commit Your Work

```bash
git status
git add frontend/src/app
git add frontend/src/components/common
git add frontend/src/features/landing
git add frontend/public
git commit -m "feat: implement public website"
git push -u origin feature/public-website
```

Submit a Pull Request for review.

---

## M3 – AI/ML Intern: Mini Chatbot

<badge color="success">M3</badge>

### Responsibility

Develop the guest chatbot interface and its basic AI backend foundation.

### Step 1 – Prepare the Environment

Install:
- Python
- Node.js
- pnpm
- Git
- Antigravity IDE

Open the root project in Antigravity.

Install frontend dependencies:

```bash
cd frontend
pnpm install
```

Prepare the Python environment:

```bash
cd ../ai-service
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Linux:

```bash
source venv/bin/activate
```

### Step 2 – Create Your Git Branch

```bash
git switch -c feature/chatbot
```

### Step 3 – Inspect Your Assigned Files

Frontend:

```text
frontend/src/components/chatbot/
frontend/src/features/chatbot/
```

Backend:

```text
ai-service/app/
```

### Step 4 – Develop the Chatbot UI

Create or edit:

```text
frontend/src/components/chatbot/chat-window.tsx
frontend/src/components/chatbot/chat-input.tsx
frontend/src/components/chatbot/chat-message.tsx
```

Create a floating chatbot launcher and integrate the chatbot into the public website through a component in:

```text
frontend/src/features/chatbot/components/
```

Requirements:
- Floating button at bottom-right.
- Chat window opens on click.
- Minimized or closed by default.
- Message display.
- Text input.
- Send button.
- Loading indicator.
- Error message handling.
- Mobile responsive layout.

Guest message:

"Sign in to unlock document sharing and advanced legal assistance."

Provide a Sign In link to `/login`.

Guest chatbot must be text-only. Do not implement file or evidence uploads in this milestone.

Coordinate with M2 before changing shared layout files.

### Step 5 – Create Python Backend Structure

Inspect:

```text
ai-service/app/main.py
ai-service/app/api/routes/chatbot.py
ai-service/app/schemas/chat_schema.py
ai-service/app/services/chat_service.py
```

Create missing files where required.

### Step 6 – Install Python Dependencies

Add required packages to:

```text
ai-service/requirements.txt
```

For the basic FastAPI foundation, dependencies can include:

```text
fastapi
uvicorn[standard]
pydantic
python-dotenv
httpx
```

Install:

```bash
pip install -r requirements.txt
```

Only add additional AI/ML packages when their implementation is actually required.

### Step 7 – Create FastAPI Application

Edit:

```text
ai-service/app/main.py
```

Requirements:
- Create the FastAPI application.
- Configure API routing.
- Add a health-check endpoint.
- Configure development CORS for the Next.js frontend.

### Step 8 – Create Chat API Route

Edit:

```text
ai-service/app/api/routes/chatbot.py
```

Create an endpoint:

```text
POST /api/chat
```

It should:
- Accept a user's text message.
- Validate the request.
- Pass the message to the chat service.
- Return a structured response.
- Handle errors.

### Step 9 – Create Pydantic Schema

Edit:

```text
ai-service/app/schemas/chat_schema.py
```

Define request and response models.

Example request:

```json
{
  "message": "What is legal assistance?"
}
```

Example response:

```json
{
  "reply": "Legal assistance helps individuals understand legal information and available support."
}
```

### Step 10 – Create Chat Service

Edit:

```text
ai-service/app/services/chat_service.py
```

Implement the initial chat service.

For the first test, a clearly identified placeholder response is acceptable. Do not claim that a placeholder is an actual AI-generated legal answer.

Actual AI integration can be added after the API foundation works.

### Step 11 – Connect Frontend and Backend

Create or edit:

```text
frontend/src/features/chatbot/services/
```

Connect the chatbot UI to:

```text
http://127.0.0.1:8000/api/chat
```

Use an environment variable for the API base URL rather than hardcoding it throughout the application.

Example:

```env
NEXT_PUBLIC_AI_API_URL=http://127.0.0.1:8000
```

Handle:
- Loading states
- API errors
- Empty messages
- Failed requests
- Successful responses

### Step 12 – Test the Backend

From the project root:

```bash
cd ai-service
```

Activate the virtual environment, then run:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Open:

```text
http://127.0.0.1:8000/docs
```

Test the chatbot endpoint through Swagger UI.

### Step 13 – Test the Frontend

Open another terminal:

```bash
cd frontend
pnpm dev
```

Open:

```text
http://localhost:3000
```

Test:
- Chatbot launcher
- Open and close
- Message input
- Send functionality
- API connection
- Loading indicator
- Error handling
- Guest Sign In link
- Mobile responsiveness

### Step 14 – Run Python Tests

Add tests under:

```text
ai-service/tests/
```

Run:

```bash
pytest
```

Also check Python syntax:

```bash
python -m compileall app
```

### Step 15 – Commit Your Work

```bash
git status
git add frontend/src/components/chatbot
git add frontend/src/features/chatbot
git add ai-service
git commit -m "feat: implement guest chatbot"
git push -u origin feature/chatbot
```

Submit a Pull Request for review.

---

# 10. Shared Development Rules

All three members must follow these rules.

## Shared File Ownership

| File / Folder | Owner |
|---|---|
| `app/layout.tsx` | Coordinated shared owner |
| `app/globals.css` | Coordinated shared owner |
| `components/ui/` | Shared, coordinate changes |
| `components/common/` | M2 |
| `components/chatbot/` | M3 |
| `features/auth/` | M1 |
| `features/landing/` | M2 |
| `features/chatbot/` | M3 |

M1 and M3 must reuse M2's Navbar and Footer where appropriate. Do not create duplicate versions.

## Git Rules

- Use separate feature branches.
- Do not work directly on `main`.
- Pull the latest approved changes before starting new work.
- Commit small, meaningful changes.
- Review changes before merging.
- Coordinate shared-file changes.
- Do not commit environment secrets.

---

# 11. How to Run the Project

The frontend and AI backend run separately.

## Frontend

Terminal 1:

```bash
cd frontend
pnpm install
pnpm dev
```

Open:

```text
http://localhost:3000
```

## AI Backend

Terminal 2:

```bash
cd ai-service
```

Activate the Python environment.

Windows:

```bash
venv\Scripts\activate
```

Linux:

```bash
source venv/bin/activate
```

Start FastAPI:

```bash
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Open:

```text
http://127.0.0.1:8000/docs
```

Keep both terminals running when testing frontend-to-AI communication.

---

# 12. Development Milestones

## Milestone 1 – Frontend Development
- Public Website
- Login
- Registration
- Guest Chatbot UI
- Responsive Design
- Frontend Integration

## Milestone 2 – Backend Development
- Supabase Configuration
- Authentication Integration
- Database Schema
- API Development
- User and Advocate Management

## Milestone 3 – AI Development
- FastAPI Chatbot
- AI Response Integration
- Embeddings
- RAG Pipeline
- Supabase pgvector Integration

## Milestone 4 – Document Processing
- PDF Extraction
- OCR
- Document Analysis
- AI-Assisted Legal Information Retrieval

## Milestone 5 – Testing and Deployment
- Unit Testing
- Integration Testing
- End-to-End Testing
- Security Review
- Production Deployment

---

# 13. Useful Commands

| Purpose | Command |
|---|---|
| Install frontend dependencies | `pnpm install` |
| Run frontend | `pnpm dev` |
| Build frontend | `pnpm build` |
| TypeScript check | `pnpm exec tsc --noEmit` |
| Lint frontend | `pnpm lint` if configured |
| Create Python environment | `python -m venv venv` |
| Install Python packages | `pip install -r requirements.txt` |
| Run FastAPI | `uvicorn app.main:app --reload` |
| Run Python tests | `pytest` |
| Check Python syntax | `python -m compileall app` |
| Check Git status | `git status` |
| Create feature branch | `git switch -c feature/name` |
| Commit changes | `git commit -m "message"` |
| Push changes | `git push origin branch-name` |

---

# 14. Project Documentation

The `docs/` directory contains:

| File | Purpose |
|---|---|
| `PRD.md` | Product Requirements |
| `modules.md` | Module Descriptions |
| `ARCHITECTURE.md` | System Architecture |
| `FeatureDevelopment.md` | Development Plan |
| `database-schema.md` | Database Design |
| `api-documentation.md` | API Documentation |
| `development-guidelines.md` | Coding Guidelines |

---

# 15. Important Notes

1. This README describes the planned project structure and workflow. Check existing files before assuming every folder or endpoint is implemented.
2. Backend integration and advanced AI features are separate milestones.
3. Do not present placeholder data as real database or AI functionality.
4. Do not invent legal information, court judgments or citations.
5. Keep credentials and private information secure.
6. Review AI-generated code before accepting changes.
7. Update documentation when architecture or implementation changes.

---

# 16. Project Links

- GitHub Repository: Add repository URL.
- Website: Add deployment URL.
- Frontend Local Server: `http://localhost:3000`
- FastAPI Documentation: `http://127.0.0.1:8000/docs`

---

# 17. Project Vision

Nyaya Saarathi aims to bridge the gap between individuals and legal assistance through accessible technology.

By combining a user-friendly platform, legal professional connectivity and AI-powered legal information, the project seeks to make navigating legal information easier for everyone.

**Nyaya Saarathi – Making Legal Assistance More Accessible.**
