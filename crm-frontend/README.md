# AI-First CRM HCP Module - Log Interaction Screen

A comprehensive, assignment-compliant implementation of an AI-first CRM interface tailored for life sciences field representatives. This application features a dual-entry "Log Interaction Screen" supporting both structured manual forms and conversational chat inputs driven by a live LangGraph orchestration engine.

## Tech Stack & Architecture
- *Frontend*: React UI styled with Google Inter typography guidelines, leveraging Redux for global state tracking.
- *Backend*: Python with FastAPI exposing REST communication API points.
- *Orchestration*: LangGraph StateGraph engine utilizing Groq Cloud LLM configurations.
- *Database*: Local SQLite tracking relational interaction schemas.

## Local Workspace Execution Setup

### Backend Architecture Setup
1. Open a terminal pane in the root folder.
2. Provide your secret Groq API token to the environment variable list:
   - Windows PowerShell: $env:GROQ_API_KEY="your_actual_groq_api_token"
   - Windows CMD: set GROQ_API_KEY=your_actual_groq_api_token
   - Mac/Linux: export GROQ_API_KEY="your_actual_groq_api_token"
3. Launch the development server engine:
   python -m uvicorn main:app --reload

### Frontend UI Architecture Setup
1. Navigate inside the web layer subfolder: cd crm-frontend
2. Start the interactive development interface: npm start
3. Open your web browser window pointing to http://localhost:300