# AI-First CRM HCP Module - Log Interaction Screen

A comprehensive, production-grade implementation of an AI-first Customer Relationship Management (CRM) system tailored explicitly for life sciences field representatives. This application introduces a high-resolution, dual-entry "Log Interaction Screen" that allows field sales professionals to capture healthcare professional (HCP) discussions dynamically via either a structured layout or a conversational chat interface.

## Architectural Overview
This system is engineered from the perspective of a life science domain expert focused on reducing administrative burden and maximizing commercial efficiency. By shifting post-meeting documentation from rigid text inputs to automated natural language processing pipelines, field representatives can ensure seamless data fidelity with zero manual coding.

### Core Tech Stack
- *Frontend Architecture*: Single Page Application built in React UI using global Redux state tracking, styled completely under the strict Google Inter typography guidelines.
- *Backend Architecture*: Microservices layer powered by Python with FastAPI to expose robust, secure REST communication endpoints.
- *Orchestration Framework*: LangGraph StateGraph engine managing complex agent loops, multi-turn states, and conditional tool execution tracks.
- *LLM Infrastructure*: Configured to interface with the Groq Cloud API, utilizing the high-capacity llama-3.3-70b-versatile foundation model as an alternative live engine to accommodate deprecation rules.
- *Database Engine*: Relational data store utilizing SQLite (pre-mapped via SQLAlchemy ORM to upscale immediately to MySQL or PostgreSQL environments).

## LangGraph Agent Framework & 5 Sales Tools
The backend utilizes a dedicated LangGraph workflow agent that acts as an automated pipeline controller. The agent tracks incoming raw conversational transcripts or form submissions, updates session state maps, and dynamically routes executions across five specific sales activity tools:

1. *Log Interaction Tool (Mandatory Core Tool)*: Intercepts raw interaction transcripts, leverages the LLM framework for advanced summarization and clinical entity extraction, and updates relational tables.
2. *Edit Interaction Tool (Mandatory Core Tool)*: Resolves validation schema issues by accepting modifications as text inputs and transforming them to update specific historical database records securely.
3. *Schedule Follow-Up Tool*: Automatically structures upcoming educational milestones, commercial call targets, or sales activity tasks inside the representative's CRM calendar workflow.
4. *Medical Insights Lookup Tool*: Dynamically queries corporate compliance regulations, approved therapeutic indications, and tier-1 formulary brand guidance parameters.
5. *HCP Profile Context Tool*: Restores historical sales detail history, segmentation data, tier metrics, and historical channel communication preferences for the targeted physician.

---

## Local Development Execution Instructions

### 1. Backend Server Setup
From the main hcp-crm-project folder directory, open your terminal and run the following setup commands:

```bash
# Set your Groq API Token variable in the active terminal environment
# Windows PowerShell:
$env:GROQ_API_KEY="your_actual_groq_api_token"

# Windows CMD:
set GROQ_API_KEY=your_actual_groq_api_token

# Mac/Linux:
export GROQ_API_KEY="your_actual_groq_api_token"

# Launch the live FastAPI application server via Uvicorn
python -m uvicorn main:app --reload
2. Frontend React UI Setup
Open a secondary terminal tab, navigate inside the web layout subdirectory, and start the development engine:
cd crm-frontend
npm install
npm start
