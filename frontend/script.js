"use strict";

const API_URL = "/api/analyze";

const bugForm = document.getElementById("bugForm");
const descriptionInput = document.getElementById("bugDescription");
const charCount = document.getElementById("charCount");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");
const errorMessage = document.getElementById("errorMessage");
const loading = document.getElementById("loading");
const results = document.getElementById("results");

let latestReport = null;
let requestInProgress = false;

function updateCharacterCount() {
    const length = descriptionInput.value.length;
    charCount.textContent = `${length} / 5000`;
    charCount.style.color = length >= 4800 ? "#ff6b83" : "";
}
descriptionInput.addEventListener("input", updateCharacterCount);

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";
}
function hideError() {
    errorMessage.textContent = "";
    errorMessage.style.display = "none";
}

function setLoading(isLoading) {
    requestInProgress = isLoading;
    loading.style.display = isLoading ? "flex" : "none";
    analyzeBtn.disabled = isLoading;
    clearBtn.disabled = isLoading;
    analyzeBtn.innerHTML = isLoading
        ? '<span class="button-symbol">◌</span> ANALYZING...'
        : '<span class="button-symbol">↗</span> ANALYZE ISSUE';
}

function setWorkflowStep(currentStep) {
    document.querySelectorAll(".workflow-step").forEach((step, index) => {
        const number = index + 1;
        const numberElement = step.querySelector(".step-number");
        step.classList.toggle("active", number === currentStep);
        step.classList.toggle("completed", number < currentStep);
        if (numberElement) {
            numberElement.textContent = number < currentStep
                ? "✓"
                : String(number).padStart(2, "0");
        }
    });
}

function setText(elementId, value) {
    const element = document.getElementById(elementId);
    if (!element) return;
    const text = value === null || value === undefined ? "" : String(value).trim();
    element.textContent = text || "Not available";
}

function renderSeverity(value) {
    const element = document.getElementById("severity");
    const allowed = ["critical", "high", "medium", "low"];
    const normalized = String(value || "Medium").toLowerCase();
    const severity = allowed.includes(normalized) ? normalized : "medium";
    element.className = `severity ${severity}`;
    element.textContent = severity.toUpperCase();
}

function renderCauses(causes) {
    const list = document.getElementById("possibleCauses");
    list.replaceChildren();
    const safeCauses = Array.isArray(causes) ? causes : [];
    (safeCauses.length ? safeCauses : ["No potential root causes were returned."])
        .forEach((cause) => {
            const item = document.createElement("li");
            item.textContent = String(cause);
            list.appendChild(item);
        });
}

function renderResults(data) {
    latestReport = data;
    setText("bugTitle", data.bug_title);
    setText("affectedFeature", data.affected_feature);
    setText("issueSummary", data.issue_summary);
    setText("severityReason", data.severity_reason);
    setText("formattedReport", data.formatted_report);
    renderSeverity(data.severity);
    renderCauses(data.possible_causes);

    results.style.display = "block";
    document.querySelectorAll(".resolution-item input").forEach((checkbox) => {
        checkbox.checked = false;
    });
    setWorkflowStep(3);
    results.scrollIntoView({ behavior: "smooth", block: "start" });
}

bugForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (requestInProgress) return;

    hideError();
    const description = descriptionInput.value.trim();

    if (description.length < 10 || description.length > 5000) {
        showError("Please enter a bug description between 10 and 5000 characters.");
        descriptionInput.focus();
        return;
    }

    setLoading(true);
    results.style.display = "none";
    setWorkflowStep(2);

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({ description })
        });

        let data;
        try {
            data = await response.json();
        } catch {
            throw new Error("The server returned an invalid response. Please try again.");
        }

        if (!response.ok) {
            throw new Error(data.detail || `Analysis failed (HTTP ${response.status}).`);
        }
        if (!data || typeof data !== "object") {
            throw new Error("Unexpected response received from the API.");
        }
        renderResults(data);
    } catch (error) {
        console.error("BugLens AI analysis error:", error);
        showError(error instanceof TypeError
            ? "Unable to reach BugLens AI. Please check your connection and try again."
            : (error.message || "An unexpected error occurred. Please try again."));
        setWorkflowStep(1);
    } finally {
        setLoading(false);
    }
});

clearBtn.addEventListener("click", () => {
    if (requestInProgress) return;
    bugForm.reset();
    updateCharacterCount();
    hideError();
    results.style.display = "none";
    loading.style.display = "none";
    latestReport = null;
    document.querySelectorAll(".resolution-item input").forEach((checkbox) => {
        checkbox.checked = false;
    });
    setWorkflowStep(1);
    document.getElementById("analyzer").scrollIntoView({ behavior: "smooth", block: "start" });
    descriptionInput.focus();
});

downloadBtn.addEventListener("click", () => {
    if (!latestReport) {
        showError("Analyze an issue before exporting a report.");
        return;
    }

    try {
        const blob = new Blob([JSON.stringify(latestReport, null, 2)], {
            type: "application/json;charset=utf-8"
        });
        const downloadUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "buglens-diagnostic-report.json";
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
    } catch (error) {
        console.error("Report export error:", error);
        showError("Could not export the report. Please try again.");
    }
});

updateCharacterCount();
hideError();
setLoading(false);
setWorkflowStep(1);
console.log("BugLens AI initialized successfully.");
