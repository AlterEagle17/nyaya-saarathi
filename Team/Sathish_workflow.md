# Advocate Portal – Functional Requirements

## 1. Advocate Dashboard

The Advocate Dashboard is the central workspace where lawyers can manage client requests, active cases, evidence verification, upcoming hearings, and legal activities.

The dashboard should provide the following sections:

- Incoming Requests
- My Cases
- Active Cases
- Evidence Pending
- Upcoming Hearings
- AI Legal Workspace
- My Documents

The case management process is divided into two major stages.

---

## 2. Case Management Workflow

### Stage 1 – Initial Client Request

When a customer submits a new legal assistance request, it will appear on the advocate's dashboard.

**Workflow:**

1. The advocate receives a new client request.
2. A **Review** button is displayed for the request.
3. The advocate can review the case overview and initial details.
4. After reviewing, the advocate can accept or reject the conversation request.
5. If accepted, the request moves to the Incoming Requests section, where the advocate and client can communicate through Open Chat.
6. The client can explain the case in detail through the conversation.
7. The advocate can request the necessary case documents and supporting evidence.

**Available Actions:**
- Review Request
- Accept Conversation
- Reject Conversation

### Stage 2 – Case Review and Activation

After the initial conversation, the client must submit the required case documents and supporting evidence.

**Workflow:**

1. The advocate reviews the submitted case details.
2. The advocate verifies the uploaded documents and evidence.
3. The advocate checks whether all required information is properly submitted.
4. If the submitted information is sufficient, the advocate can accept the case.
5. The accepted case moves to the Active Cases section under My Cases.
6. If the information or evidence is insufficient, the advocate can request additional documents or clarification.

**Available Actions:**
- Review Case
- Accept Case
- Decline Case
- Request Additional Information

---

## 3. Incoming Requests

The Incoming Requests section displays new client conversation requests that are waiting for advocate review.

### Features

- Display newly received client requests.
- Provide a Review button to access the request.
- Show the client's case overview and initial description.
- Allow advocates to read the submitted case details.
- Provide Accept Conversation and Reject Conversation options.

### Open Conversation Chat

Once the advocate accepts a conversation request, an Open Chat becomes available.

Both the advocate and client can:

- Exchange messages.
- Discuss case-related information.
- Clarify legal issues.
- Request additional case details.
- Communicate about required documents and evidence.

The conversation helps the advocate understand the client's situation before proceeding with formal case acceptance.

---

## 4. My Cases

The My Cases section is the main workspace for managing client cases.

It contains two primary categories:

### 4.1 Active Cases

Displays cases that have been reviewed and accepted by the advocate.

Each active case should contain:

- Case Overview
- AI-Generated Case Summary
- Client-Approved Documents
- Uploaded Case Documents
- Supporting Evidence
- Evidence Verification Status
- Upcoming Tasks
- Upcoming Hearings

### 4.2 Evidence Pending

Displays cases or evidence submissions that require further review or verification.

The advocate can:

- View pending evidence.
- Review uploaded documents.
- Verify evidence individually.
- Identify missing or incomplete documents.
- Request additional evidence from clients.
- Update the evidence verification status.

**Evidence Status:**
- Pending Review
- Under Review
- Verified
- Additional Evidence Required

### Case Workspace

Each case should have a dedicated workspace with separate sections for:

1. Case Overview
2. Documents
3. Evidence
4. AI Case Assistant
5. Tasks
6. Hearings

This separation helps advocates access case-related information without navigating through multiple pages.

---

## 5. Upcoming Hearings and Tasks

The Upcoming Hearings section displays scheduled client consultations, court hearings, and other important case-related appointments.

### Hearing Details

Each scheduled hearing or consultation should display:

- Case Name / Case ID
- Client Name
- Hearing or Consultation Type
- Date
- Day
- Time
- Meeting Details
- Hearing Status

The date, day, and time must be clearly displayed.

### Task Management

Advocates should be able to view upcoming case-related tasks, deadlines, and important activities.

Examples:

- Document verification
- Evidence review
- Case preparation
- Legal research
- Draft preparation
- Upcoming hearings

---

## 6. AI Legal Workspace

The AI Legal Workspace provides AI-powered tools to assist advocates with legal research, case analysis, and document drafting.

### Features

**1. Case Analysis**
- Analyse the case details.
- Generate a structured case summary.
- Identify important legal issues.
- Understand the facts and circumstances of the case.

**2. Evidence Analysis**
- Review uploaded evidence individually.
- Extract relevant information from documents.
- Identify important details.
- Help identify missing or inconsistent information.
- Provide evidence-related insights for advocate review.

**3. Legal Research**
- Research relevant laws and legal provisions.
- Find applicable legal sections.
- Identify relevant judgments and precedents.
- Assist advocates in understanding legal arguments.

**4. Legal Drafting**
- Assist in preparing legal documents.
- Generate draft documents based on case information.
- Help prepare legal notices and other case-related drafts.
- Allow advocates to review and modify AI-generated drafts.

AI-generated outputs must be reviewed and approved by the advocate before being used in legal proceedings.

---

## 7. My Documents

The My Documents section provides centralized document management for all advocate-related activities.

Documents should be organized into three separate categories.

### 7.1 Client Case Documents

Contains documents submitted by clients, including:

- Case-related documents
- Personal supporting documents
- Client-approved documents
- Other case-related files

### 7.2 Uploaded Evidence

Contains evidence files submitted by clients for their cases.

Examples:

- Images
- PDF documents
- Supporting files
- Other relevant evidence

Evidence should be organized according to the corresponding case.

### 7.3 Advocate Drafts

Contains documents created or modified by the advocate.

Examples:

- Legal notices
- Case summaries
- Legal arguments
- Draft petitions
- Other legal documents

Advocates should be able to access, review, organize, and manage documents separately.

---

## 8. Overall Advocate Portal Workflow

The complete advocate workflow is:

1. Client submits a legal assistance request.
2. Advocate receives the request on the dashboard.
3. Advocate reviews the initial case details.
4. Advocate accepts or rejects the conversation.
5. If accepted, Open Chat becomes available.
6. Client explains the case and submits required documents and evidence.
7. Advocate verifies the submitted information.
8. Advocate accepts or declines the case.
9. Accepted cases move to Active Cases.
10. Advocate manages documents, evidence, tasks, and hearings.
11. AI Legal Workspace assists with case analysis, evidence analysis, research, and drafting.
12. All client documents, uploaded evidence, and advocate drafts are organized in My Documents.

---

## 9. Main Advocate Portal Modules

| Module | Purpose |
|---|---|
| Dashboard | Overview of requests, cases, tasks, and hearings |
| Incoming Requests | Review and manage new client conversation requests |
| Open Chat | Communicate with clients about their cases |
| My Cases | Manage accepted cases |
| Active Cases | Access ongoing case workspaces |
| Evidence Pending | Review and verify submitted evidence |
| Upcoming Hearings | Manage consultation schedules and hearing dates |
| Tasks | Track case-related activities and deadlines |
| AI Legal Workspace | AI-powered research, analysis, and drafting |
| My Documents | Manage client documents, evidence, and advocate drafts |

---

**End of Advocate Portal Functional Requirements**