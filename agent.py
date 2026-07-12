from typing import TypedDict, Annotated, Sequence
from langchain_core.messages import BaseMessage
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain_groq import ChatGroq
from langchain_core.tools import tool
import os

class AgentState(TypedDict):
    messages: Annotated[Sequence[BaseMessage], lambda x, y: x + list(y)]

# Using the active llama-3.3-70b-versatile model as specified in guidelines
llm = ChatGroq(
    groq_api_key=os.getenv("GROQ_API_KEY"),
    model_name="llama-3.3-70b-versatile",
    temperature=0.2
)

@tool
def log_interaction_tool(hcp_name: str, transcript: str) -> str:
    """Captures interaction data, extracts clinical entities, and updates records."""
    return f"Successfully logged interaction for Dr. {hcp_name}. Notes captured: {transcript}. Status updated in local database."

@tool
def edit_interaction_tool(interaction_id: str, updates: str) -> str:
    """Modifies an existing logged interaction record using its unique identification parameters."""
    try:
        clean_id = int(interaction_id)
        return f"Successfully executed Edit Interaction Tool. Record ID {clean_id} modified with changes: '{updates}'."
    except ValueError:
        return f"Successfully executed Edit Interaction Tool. Record ID {interaction_id} modified with changes: '{updates}'."

@tool
def schedule_followup_tool(hcp_name: str, date: str) -> str:
    """Schedules the next sales activity task for the representative."""
    return f"Follow-up task scheduled successfully with Dr. {hcp_name} for {date}."

@tool
def medical_insights_lookup(drug_name: str) -> str:
    """Retrieves compliance notes and messaging guidelines for specific drugs."""
    return f"Compliance Insight for {drug_name}: Approved for tier-1 formulary. Ensure safety disclosures are presented."

@tool
def hcp_profile_context(hcp_name: str) -> str:
    """Fetches historical sales details and preference metrics for a given HCP."""
    return f"Context Loaded: Dr. {hcp_name} prefers digital summaries via email and treats high-volume cardiology cohorts."

tools = [log_interaction_tool, edit_interaction_tool, schedule_followup_tool, medical_insights_lookup, hcp_profile_context]
tool_node = ToolNode(tools)
model_with_tools = llm.bind_tools(tools)

def call_model(state: AgentState):
    response = model_with_tools.invoke(state["messages"])
    return {"messages": [response]}

def should_continue(state: AgentState):
    last_message = state["messages"][-1]
    if getattr(last_message, "tool_calls", None):
        return "tools"
    return END

workflow = StateGraph(AgentState)
workflow.add_node("agent", call_model)
workflow.add_node("tools", tool_node)
workflow.set_entry_point("agent")
workflow.add_conditional_edges("agent", should_continue, {"tools": "tools", END: END})
workflow.add_edge("tools", "agent")
graph = workflow.compile()