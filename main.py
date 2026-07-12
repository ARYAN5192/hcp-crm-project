from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import engine, Base
from agent import graph
from langchain_core.messages import HumanMessage

# This explicit line forces your backend to build the missing tables in crm.db instantly
Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI-First CRM HCP API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatPayload(BaseModel):
    message: str

@app.post("/api/chat")
async def process_crm_chat(payload: ChatPayload):
    try:
        initial_state = {
            "messages": [HumanMessage(content=payload.message)]
        }
        output = graph.invoke(initial_state)
        final_reply = output["messages"][-1].content
        return {"response": final_reply}
    except Exception as e:
        return {"response": f"⚠️ Pipeline Note: {str(e)}"}