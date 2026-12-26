# 🐞 BugLens AI — Intelligent Bug Report Analyzer

**Turn unstructured software bug reports into clear, structured diagnostic insights.**

BugLens AI is an AI-powered bug analysis application built with **FastAPI, LangGraph, and Groq**. It processes a natural-language issue description and produces a structured report to help developers understand and triage reported problems.

## 🚀 Live Demo

| Resource | Link |
|---|---|
| **Live Application** | [buglens-ai-umber.vercel.app](https://buglens-ai-umber.vercel.app) |
| **API Health** | [Check API status](https://buglens-ai-umber.vercel.app/api/health) |
| **Interactive API Docs** | [Open Swagger UI](https://buglens-ai-umber.vercel.app/docs) |

> **Note:** AI-powered analysis requires a valid `GROQ_API_KEY` configured in the deployment environment.

## ✨ What It Does

- **Bug summarization** — creates a concise issue title and summary from a raw report.
- **Feature identification** — identifies the application feature affected by the issue.
- **Severity assessment** — classifies reported issues as Critical, High, Medium, or Low.
- **Root-cause hypotheses** — suggests plausible causes to guide investigation.
- **Structured output** — organizes findings into a readable diagnostic report.
- **JSON export** — lets users export the generated diagnostic report.
- **Simple controls** — clear/reset functionality for another analysis.
- **Responsive interface** — dark-themed UI designed for desktop and mobile screens.
- **Optional observability** — supports LangSmith tracing when configured.

## 🔄 How It Works

1. Enter a software bug report in plain language.
2. The FastAPI backend receives the report.
3. A LangGraph workflow coordinates the analysis steps.
4. The configured Groq model generates diagnostic insights.
5. BugLens AI presents the structured report for review and export.

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| Backend | Python, FastAPI |
| AI workflow | LangGraph, LangChain Groq |
| LLM provider | Groq API |
| Frontend | HTML, CSS, JavaScript |
| Observability | LangSmith (optional) |
| Deployment | Vercel |

## 📁 Project Structure

```text
AI-Bug-Report-Analyzer/
├── api/
│   └── index.py
├── backend/
│   ├── main.py
│   ├── graph.py
│   ├── nodes.py
│   └── state.py
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .env.example
├── .python-version
├── requirements.txt
├── vercel.json
└── README.md
```

## ⚙️ Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Rohama789-blip/AI-Bug-Report-Analyzer.git
cd AI-Bug-Report-Analyzer
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

Activate it:

**Windows**
```bash
venv\Scripts\activate
```

**macOS / Linux**
```bash
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b

# Optional LangSmith tracing
LANGSMITH_TRACING=false
LANGSMITH_API_KEY=your_langsmith_api_key
LANGSMITH_PROJECT=BugLens-AI
```

Keep credentials private. Never commit your real `.env` file or expose API keys in source code.

### 5. Start the server

```bash
uvicorn backend.main:app --reload
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000).

API documentation: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs).

## ☁️ Deploy on Vercel

The repository includes a Vercel configuration and a FastAPI entry point at `api/index.py`.

1. Import this GitHub repository into Vercel.
2. Add the environment variables listed below to the required deployment environments.
3. Deploy the `main` branch.
4. Open the live application and verify the API health endpoint.

### Environment variables

| Variable | Required | Purpose |
|---|---:|---|
| `GROQ_API_KEY` | Yes | Authenticates requests to the Groq API |
| `GROQ_MODEL` | No | Model selection; defaults to `openai/gpt-oss-20b` |
| `LANGSMITH_TRACING` | No | Enables LangSmith tracing when set to `true` |
| `LANGSMITH_API_KEY` | No | LangSmith API key when tracing is enabled |
| `LANGSMITH_PROJECT` | No | LangSmith project name |

The frontend and API are served from the same Vercel deployment.

## 🧪 Example Bug Report

```text
When a user clicks the login button after entering valid
credentials, nothing happens and the dashboard does not open.
```

The generated diagnostic report can include an issue title, affected feature, summary, severity, severity rationale, and possible root-cause hypotheses.

## 🔎 Optional: LangSmith Tracing

To enable workflow tracing:

1. Create an account at [LangSmith](https://smith.langchain.com/).
2. Generate a LangSmith API key.
3. Set `LANGSMITH_TRACING=true` and configure `LANGSMITH_API_KEY`.
4. Set `LANGSMITH_PROJECT=BugLens-AI`.
5. Run an analysis and inspect the project traces in LangSmith.

## 🔐 Security

- Store API keys in environment variables.
- Do not commit secrets or local `.env` files.
- Use separate credentials for local development and hosted deployments.

## 📄 License

For educational and portfolio purposes. Add a license file if you intend to distribute this project under a specific open-source license.
