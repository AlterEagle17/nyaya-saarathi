# Nyaya Saarathi

**A Legal-Tech Platform for Accessible Legal Assistance**

Nyaya Saarathi is a web-based legal assistance platform designed to connect individuals with legal professionals and provide accessible legal information through AI-powered assistance.

## Project Folder Structure

```text
nyaya-saarathi/
│
├── frontend/                              # Next.js Frontend Application
│   │
│   ├── public/                            # Static assets
│   │   ├── images/
│   │   ├── icons/
│   │   ├── fonts/
│   │   └── favicon.ico
│   │
│   ├── src/
│   │   │
│   │   ├── app/                           # Next.js App Router
│   │   │   │
│   │   │   ├── (public)/                  # Public Website [M2]
│   │   │   │   ├── page.tsx               # Landing Page
│   │   │   │   ├── about/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── services/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── how-it-works/
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── resources/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── contact/
│   │   │   │       └── page.tsx
│   │   │   │
│   │   │   ├── (auth)/                    # Authentication [M1]
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── register/
│   │   │   │       ├── page.tsx           # Account Selection
│   │   │   │       ├── individual/
│   │   │   │       │   └── page.tsx
│   │   │   │       └── advocate/
│   │   │   │           └── page.tsx
│   │   │   │
│   │   │   ├── api/                       # Next.js API Routes
│   │   │   │   ├── auth/
│   │   │   │   ├── users/
│   │   │   │   ├── advocates/
│   │   │   │   └── chatbot/
│   │   │   │
│   │   │   ├── layout.tsx                # Root Layout
│   │   │   ├── globals.css               # Global Styles
│   │   │   └── not-found.tsx             # 404 Page
│   │   │
│   │   ├── components/                    # Reusable Components
│   │   │   ├── ui/                        # shadcn/ui
│   │   │   ├── common/                    # Shared Components [M2]
│   │   │   │   ├── navbar.tsx
│   │   │   │   ├── footer.tsx
│   │   │   │   └── logo.tsx
│   │   │   ├── layout/
│   │   │   └── chatbot/                   # Chatbot UI [M3]
│   │   │       ├── chat-window.tsx
│   │   │       ├── chat-input.tsx
│   │   │       └── chat-message.tsx
│   │   │
│   │   ├── features/                      # Feature-specific Code
│   │   │   ├── auth/                      # Login & Registration [M1]
│   │   │   │   ├── components/
│   │   │   │   ├── actions/
│   │   │   │   ├── schemas/
│   │   │   │   └── types/
│   │   │   │
│   │   │   ├── landing/                   # Public Website [M2]
│   │   │   │   └── components/
│   │   │   │
│   │   │   └── chatbot/                   # Chatbot Logic [M3]
│   │   │       ├── components/
│   │   │       ├── services/
│   │   │       └── types/
│   │   │
│   │   ├── lib/                           # Utilities & Configurations
│   │   │   ├── supabase/
│   │   │   │   ├── client.ts
│   │   │   │   └── server.ts
│   │   │   ├── validations/
│   │   │   └── utils.ts
│   │   │
│   │   ├── hooks/                         # Custom React Hooks
│   │   ├── types/                         # Shared TypeScript Types
│   │   ├── config/                        # App Configuration
│   │   └── middleware.ts                 # Route Protection (when needed)
│   │
│   ├── components.json
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
│
├── ai-service/                            # Python AI/ML Application [M3]
│   │
│   ├── app/
│   │   ├── main.py                       # FastAPI Entry Point
│   │   ├── api/
│   │   │   └── routes/
│   │   │       └── chatbot.py
│   │   ├── schemas/
│   │   │   └── chat_schema.py             # Pydantic Schemas
│   │   ├── services/
│   │   │   └── chat_service.py
│   │   ├── rag/                          # Retrieval-Augmented Generation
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
├── supabase/                              # Database Configuration
│   ├── migrations/                       # SQL Migrations
│   ├── seed.sql                          # Initial Database Data
│   └── config.toml                       # Supabase Configuration
│
├── tests/                                 # Project Testing
│   ├── e2e/                              # Playwright
│   ├── unit/                             # Vitest
│   └── integration/
│
├── docs/                                  # Project Documentation
│   ├── PRD.md                            # Product Requirements
│   ├── modules.md                        # Module Descriptions
│   ├── ARCHITECTURE.md                   # System Architecture
│   ├── FeatureDevelopment.md             # Development Plan
│   ├── database-schema.md                # Database Design
│   ├── api-documentation.md              # API Documentation
│   └── development-guidelines.md         # Coding Guidelines
│
├── .gitignore
├── .env.example
├── pnpm-workspace.yaml
├── package.json
└── README.md
```

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, TypeScript, Tailwind CSS |
| UI Components | shadcn/ui, Lucide React |
| Backend | Next.js API Routes |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Authorization | Supabase RLS |
| Storage | Supabase Storage |
| Realtime | Supabase Realtime |
| Vector Database | Supabase pgvector |
| AI Backend | Python, FastAPI, Pydantic |
| AI Architecture | RAG, Embeddings |
| Document Processing | PyMuPDF, Tesseract OCR |
| Package Manager | pnpm |
| Version Control | Git, GitHub |
| Frontend Deployment | Vercel |
| AI Deployment | Render / Railway |
| Testing | Playwright, Vitest, Pytest |

## Team Responsibilities

| Member | Role | Responsibilities |
|---|---|---|
| M1 | Full Stack Intern | Login and Registration |
| M2 | Full Stack Intern | Landing Page and Public Website |
| M3 | AI/ML Intern | Mini Chatbot and AI Service |

### Member 1 – Authentication
- Login Page
- Account Type Selection
- Individual Registration
- Advocate Registration
- Form Validation

### Member 2 – Public Website
- Landing Page
- Navbar and Footer
- About Us
- Services
- How It Works
- Resources
- Contact Us
- Responsive Design

### Member 3 – AI/ML
- Guest Mini Chatbot UI
- Chat Window and Message Interface
- FastAPI Backend
- Pydantic Schemas
- Basic AI Response Integration
- Future RAG and Document Processing

## Development Guidelines

1. Follow the agreed project folder structure.
2. Use TypeScript for frontend development.
3. Create reusable components wherever possible.
4. Follow consistent naming conventions.
5. Do not modify shared files without coordinating with the team.
6. Use Git branches for individual feature development.
7. Test features before merging into the main branch.
8. Never commit secret keys or environment variables.

## Getting Started

### Prerequisites

- Node.js
- pnpm
- Python
- Git

### Frontend Setup

```bash
cd frontend
pnpm install
pnpm dev
```

### AI Service Setup

```bash
cd ai-service
python -m venv venv
```

Activate the virtual environment and install dependencies:

```bash
pip install -r requirements.txt
```

### Development Server

Open the frontend in your browser:

```text
http://localhost:3000
```

## Project Documentation

Detailed project documentation is maintained inside the `docs/` directory:

- `PRD.md` – Product Requirements Document
- `modules.md` – Module Descriptions
- `ARCHITECTURE.md` – System Architecture
- `FeatureDevelopment.md` – Feature Development Plan
- `database-schema.md` – Database Schema
- `api-documentation.md` – API Documentation
- `development-guidelines.md` – Development Guidelines

---

**Nyaya Saarathi – Making Legal Assistance More Accessible.**
