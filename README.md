# 🐞 BugLens AI — AI Bug Report Analyzer

BugLens AI turns raw software issue descriptions into structured diagnostic reports using **LangGraph, Groq, and FastAPI**.

## 🚀 Live Demo

- **Live Application:** https://buglens-ai-umber.vercel.app
- **API Health:** https://buglens-ai-umber.vercel.app/api/health
- **Interactive API Docs:** https://buglens-ai-umber.vercel.app/docs

> The AI analysis endpoint requires a valid `GROQ_API_KEY` configured in the Vercel project environment variables.

## ✨ Features

- 🤖 AI-powered bug analysis
- 📝 Automatic bug title and issue summary
- 🎯 Affected feature identification
- 🚦 Bug severity classification (Critical, High, Medium, Low)
- 🔍 Plausible root-cause hypotheses
- 📋 Structured diagnostic reports
- 📥 Export diagnostic reports as JSON
- 🧹 Clear and reset functionality
- 📱 Responsive dark-themed interface
- 📊 Optional LangSmith tracing for workflow observability

## 🛠️ Tech Stack

**Backend**
- Python 3.12
- FastAPI
- LangGraph
- LangChain Groq
- Groq API
- Optional LangSmith tracing

**Frontend**
- HTML5
- CSS3
- JavaScript

**Deployment**
- Vercel (FastAPI serverless deployment)

## 📂 Project Structure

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

## ⚙️ Local Installation

### 1. Clone the repository

```bash
git clone https://github.com/Rohama789-blip/AI-Bug-Report-Analyzer.git
cd AI-Bug-Report-Analyzer
```

### 2. Create and activate a virtual environment

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

macOS / Linux:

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

# Optional: enable LangSmith tracing
LANGSMITH_TRACING=false
LANGSMITH_API_KEY=your_langsmith_api_key
LANGSMITH_PROJECT=BugLens-AI
```

Never commit your actual `.env` file or expose API keys.

### 5. Start the application

From the project root:

```bash
uvicorn backend.main:app --reload
```

Open http://127.0.0.1:8000.

Interactive API documentation: http://127.0.0.1:8000/docs

## ☁️ Vercel Deployment

The repository is configured for Vercel with a FastAPI entry point at `api/index.py`. Connect the GitHub repository to Vercel and add the following environment variable:

| Variable | Required | Description |
|---|---|---|
| `GROQ_API_KEY` | Yes | Your Groq API key |
| `GROQ_MODEL` | No | Defaults to `openai/gpt-oss-20b` |
| `LANGSMITH_TRACING` | No | Set to `true` to enable tracing |
| `LANGSMITH_API_KEY` | No | LangSmith key, if tracing is enabled |
| `LANGSMITH_PROJECT` | No | LangSmith project name |

Deploy from the `main` branch. The frontend and API are served from the same FastAPI deployment.

## 🧪 Example Input

```text
When a user clicks the login button after entering valid
credentials, nothing happens and the dashboard does not open.
```

BugLens AI returns a structured report with the issue title, affected feature, summary, severity, severity reason, and possible root-cause hypotheses.

## 📊 LangSmith Tracing

LangSmith tracing is optional. To enable it:

1. Create an account at https://smith.langchain.com/.
2. Generate a LangSmith API key.
3. Set `LANGSMITH_TRACING=true` and configure the API key.
4. Analyze a bug report and inspect the `BugLens-AI` project in LangSmith.

## 📄 License

For educational and portfolio purposes. Add a license file if you plan to distribute the project under a specific open-source license.
