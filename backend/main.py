import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"
load_dotenv(BASE_DIR / ".env")

from graph import bug_report_graph

app = FastAPI(
    title="BugLens AI",
    description="AI-powered software bug analysis using Groq and LangGraph.",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class BugRequest(BaseModel):
    description: str = Field(
        min_length=10,
        max_length=5000,
        description="Software bug description",
    )


@app.get("/", include_in_schema=False)
def frontend():
    return FileResponse(FRONTEND_DIR / "index.html")


@app.get("/health")
@app.get("/api/health")
def health():
    return {"status": "healthy"}


@app.post("/analyze")
@app.post("/api/analyze")
def analyze_bug(request: BugRequest):
    if not os.getenv("GROQ_API_KEY"):
        raise HTTPException(
            status_code=500,
            detail="GROQ_API_KEY is not configured for this deployment.",
        )

    try:
        result = bug_report_graph.invoke({
            "bug_description": request.description
        })
        return {
            "bug_title": result.get("bug_title", ""),
            "affected_feature": result.get("affected_feature", ""),
            "issue_summary": result.get("issue_summary", ""),
            "severity": result.get("severity", "Medium"),
            "severity_reason": result.get("severity_reason", ""),
            "possible_causes": result.get("possible_causes", []),
            "formatted_report": result.get("formatted_report", ""),
        }
    except Exception as exc:
        print(f"Bug analysis failed: {exc}")
        raise HTTPException(
            status_code=500,
            detail="Bug analysis failed. Verify the Groq configuration and try again.",
        )


# Serve the existing frontend from the same FastAPI deployment.
app.mount("/", StaticFiles(directory=FRONTEND_DIR), name="frontend")
