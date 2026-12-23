# Nyaya Saarathi – Project Modules

**Document Version:** 1.0  
**Status:** Draft  
**Project:** Nyaya Saarathi  
**Last Updated:** December 2026

---

## 1. Introduction

Nyaya Saarathi is divided into multiple functional modules to maintain a modular, scalable, and maintainable application structure.

Each module handles a specific responsibility within the platform. These modules work together to provide legal information, advocate discovery, legal assistance request management, communication, and AI-powered assistance.

## 2. Module Overview

The project is organized into the following major modules:

1. Public Website Module
2. Authentication and Registration Module
3. Individual Module
4. Advocate Module
5. Legal Assistance Request Module
6. Advocate Discovery Module
7. AI Legal Assistant Module
8. Document Management Module
9. Messaging Module
10. Notification Module
11. Admin and Verification Module (Proposed)
12. Database and Security Module

---

## 3. Public Website Module

**Purpose:** Provide information about Nyaya Saarathi to visitors.

### Pages
- Home
- About Us
- Services
- How It Works
- Resources
- Contact Us

### Responsibilities
- Display platform information.
- Explain services and features.
- Provide public legal resources.
- Provide navigation to login and registration.
- Support responsive website layouts.

**Access:** Guest, Individual, Advocate.

---

## 4. Authentication and Registration Module

**Purpose:** Manage user registration, login, logout, and authentication.

### Features
- Individual registration.
- Advocate registration.
- Login.
- Logout.
- Form validation.
- Authentication session management.
- Role-based access control.
- Password recovery (Proposed).

### Responsibilities
- Validate registration information.
- Authenticate users.
- Maintain user sessions.
- Identify user roles.
- Protect authenticated routes.

**Technology:** Supabase Auth.

**Access:** Guest, Individual, Advocate.

---

## 5. Individual Module

**Purpose:** Provide individuals with the features required to access legal assistance.

### Features
- Individual dashboard.
- Profile management.
- Legal assistance requests.
- Advocate discovery.
- Messaging.
- Document management.
- Notifications.
- Settings.

### Responsibilities
- Display individual dashboard information.
- Allow individuals to submit legal assistance requests.
- Allow users to track request status.
- Provide access to relevant conversations.
- Manage individual profile information.

**Access:** Authenticated Individual.

---

## 6. Advocate Module

**Purpose:** Allow advocates to manage their professional profiles and legal assistance requests.

### Features
- Advocate dashboard.
- Professional profile management.
- Incoming requests.
- Request acceptance and rejection.
- Case-related information.
- Messaging.
- Document management.
- Availability management.
- Notifications.
- Settings.

### Responsibilities
- Display advocate dashboard information.
- Manage professional details.
- Review incoming requests.
- Update request status through permitted actions.
- Manage communication with individuals.
- Maintain availability information.

**Access:** Authenticated Advocate.

---

## 7. Legal Assistance Request Module

**Purpose:** Manage legal assistance requests between individuals and advocates.

### Features
- Request creation.
- Request details.
- Request listing.
- Request review.
- Accept or reject requests.
- Request status tracking.

### Proposed Workflow

1. Individual creates a request.
2. Request details are stored in the database.
3. Suitable advocates can access the request according to the platform's matching and visibility rules.
4. Advocate reviews the request.
5. Advocate accepts or rejects it.
6. Individual receives the updated status.
7. Authorized participants can continue communication.

### Responsibilities
- Validate request information.
- Store request details.
- Manage request status.
- Enforce access permissions.
- Maintain request history where supported.

---

## 8. Advocate Discovery Module

**Purpose:** Help individuals find advocates based on relevant professional information.

### Features
- Advocate listing.
- Advocate profile viewing.
- Search.
- Filtering.
- Practice-area information.
- Professional details.

### Responsibilities
- Retrieve advocate profile information.
- Support search and filtering.
- Display relevant advocate details.
- Provide a pathway to submit legal assistance requests.

---

## 9. AI Legal Assistant Module

**Purpose:** Provide AI-powered general legal information to users.

### Features
- Text-based chatbot.
- Conversational interaction.
- Context-aware responses where supported.
- Legal information retrieval using RAG.
- Authenticated document sharing and processing (Proposed).
- Guest chatbot access with limitations.

### Responsibilities
- Receive user questions.
- Retrieve relevant legal information where available.
- Generate understandable responses.
- Handle unsupported questions appropriately.
- Avoid fabricated legal information and citations.
- Encourage professional legal consultation for important decisions.

### Technology
- Python.
- FastAPI.
- Pydantic.
- Retrieval-Augmented Generation (RAG).
- Supabase pgvector.

**Important:** The AI assistant provides general legal information and does not replace a qualified advocate.

---

## 10. Document Management Module

**Purpose:** Manage legal documents uploaded by authorized users.

### Features
- Document upload.
- Document listing.
- Document viewing or downloading.
- Request-related document association.
- Secure document access.

### Responsibilities
- Validate uploaded files.
- Store documents securely.
- Associate documents with authorized users or requests.
- Enforce access permissions.

### Technology
- Supabase Storage.
- PyMuPDF.
- Tesseract OCR.

---

## 11. Messaging Module

**Purpose:** Support communication between individuals and advocates.

### Features
- Conversation management.
- Send and receive messages.
- Conversation history.
- Access-controlled communication.

### Responsibilities
- Store messages.
- Retrieve conversation history.
- Restrict conversations to authorized participants.
- Support real-time updates where implemented.

**Technology:** Supabase and Supabase Realtime.

---

## 12. Notification Module

**Purpose:** Inform users about important platform activities.

### Proposed Notifications
- New legal assistance request.
- Request accepted or rejected.
- Request status updates.
- New messages.
- Relevant platform updates.

### Responsibilities
- Generate notifications for supported events.
- Associate notifications with users.
- Display notifications.
- Maintain read/unread status where implemented.

---

## 13. Admin and Verification Module (Proposed)

**Purpose:** Support administrative operations and advocate verification.

### Proposed Features
- Admin dashboard.
- User management.
- Advocate verification review.
- Profile moderation.
- Platform monitoring.

### Responsibilities
- Review advocate verification information.
- Manage permitted administrative operations.
- Support platform integrity.

**Note:** Admin workflows and permissions must be finalized before implementation.

---

## 14. Database and Security Module

**Purpose:** Manage data storage, access control, and application security.

### Responsibilities
- Store user information.
- Store advocate profiles.
- Store legal assistance requests.
- Store messages and notifications.
- Manage document metadata.
- Enforce data access policies.
- Protect sensitive information.

### Technology
- Supabase PostgreSQL.
- Supabase Auth.
- Row Level Security (RLS).
- Supabase Storage.
- Supabase pgvector.

---

## 15. Module Interaction

The modules interact to provide complete user workflows.

### Individual Request Workflow

1. Authentication Module verifies the individual.
2. Individual Module provides dashboard access.
3. Advocate Discovery Module helps identify advocates.
4. Legal Assistance Request Module creates and manages the request.
5. Advocate Module provides request review functionality.
6. Notification Module communicates relevant status changes.
7. Messaging Module supports communication.
8. Document Management Module handles related documents.

### AI Assistant Workflow

1. User opens the AI assistant.
2. AI Legal Assistant Module receives the question.
3. AI service retrieves relevant information where supported.
4. AI service generates a response.
5. Response is displayed in the chatbot interface.

### High-Level Module Relationship

```text
                  NYAYA SAARATHI
                         |
          +--------------+--------------+
          |              |              |
     Public Website  Authentication  AI Assistant
                         |
                Role-Based Access
                         |
              +----------+----------+
              |                     |
        Individual Module     Advocate Module
              |                     |
              +----------+----------+
                         |
              Legal Request Module
                         |
          +--------------+--------------+
          |              |              |
     Messaging      Documents      Notifications
          |              |              |
          +--------------+--------------+
                         |
                Database & Security
```

---

## 16. Module Dependencies

| Module | Main Dependency |
|---|---|
| Public Website | Frontend components |
| Authentication | Supabase Auth |
| Individual | Authentication, Database |
| Advocate | Authentication, Database |
| Legal Assistance Request | Individual, Advocate, Database |
| Advocate Discovery | Advocate profiles, Database |
| AI Legal Assistant | FastAPI, RAG, pgvector |
| Document Management | Supabase Storage |
| Messaging | Database, Supabase Realtime |
| Notification | Database, application events |
| Admin and Verification | Authentication, Database |
| Database and Security | Supabase services |

---

## 17. Conclusion

The modular structure of Nyaya Saarathi separates platform responsibilities into manageable components.

Each module has a defined purpose and interacts with other modules through appropriate application interfaces and services.

This structure supports easier development, testing, maintenance, and future expansion.

**End of Project Modules Document**