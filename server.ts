import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini safely, logging a friendly message if missing
let ai: GoogleGenAI | null = null;
const API_KEY = process.env.GEMINI_API_KEY;

if (API_KEY && API_KEY !== "MY_GEMINI_API_KEY" && API_KEY.trim() !== "") {
  console.log("Initializing server-side Gemini client...");
  ai = new GoogleGenAI({
    apiKey: API_KEY,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY is not defined. Running in mock-simulation mode for the AI agent workflow.");
}

// Simulated mock generator for fallback or testing
function getSimulatedWorkflow(task: string) {
  const taskLower = task.toLowerCase();
  
  if (taskLower.includes("study") || taskLower.includes("schedule") || taskLower.includes("learn")) {
    return {
      userGoal: task,
      plan: [
        "Assess current knowledge level and define target learning outcomes (e.g., active recall targets, exam date).",
        "Deconstruct the study topic into structured manageable sub-topics or micro-modules.",
        "Calculate total available study hours against the timeline to allocate realistic timeblocks.",
        "Incorporate optimal scientific intervals like the Pomodoro Technique (25m study, 5m break) and Spaced Repetition reviews.",
        "Establish mock-testing milestones at key intervals to validate retrieval strength."
      ],
      tools: [
        { name: "Calendar Calculator Tool", description: "Computes total days, study slots, and optimal spaced repetition intervals based on target dates." },
        { name: "Syllabus Parser", description: "Extracts key concepts, definitions, and learning weight from reading material dynamically." },
        { name: "Memory Retention Estimator", description: "Simulates memory decay curves to auto-schedule review sessions." }
      ],
      response: `Here is your optimized Study Schedule for: "${task}"\n\n` +
        `📅 **Phase 1: Foundation (Days 1-3)**\n` +
        `• Focus: High-level mapping and active reading. Allocate 1.5 hours/day.\n` +
        `• Activity: Create summary sheets and list 10 core questions for active recall.\n\n` +
        `🧠 **Phase 2: Deep Dive & Practice (Days 4-7)**\n` +
        `• Focus: Intense problem-solving & retrieval practice. Allocate 2 hours/day.\n` +
        `• Activity: Solve practice questions; review missed items on a 24h & 72h spaced interval.\n\n` +
        `🔄 **Phase 3: Ultimate Reinforcement (Days 8-10)**\n` +
        `• Focus: Mock exam environments and targeted gap-filling.\n` +
        `• Tip: Explain the hardest concept to an imaginary student (Feynman Technique).`
    };
  }

  if (taskLower.includes("summarize") || taskLower.includes("document") || taskLower.includes("idea") || taskLower.includes("write")) {
    return {
      userGoal: task,
      plan: [
        "Scan the raw document text or core idea for key thematic anchors and main objectives.",
        "Identify and extract key supporting assumptions, arguments, or contentions.",
        "Filter out repetitive vocabulary, conversational padding, or non-essential examples.",
        "Synthesize the findings into an executive summary containing high-impact bullet points.",
        "Format the summary using clear hierarchical Markdown headers for swift comprehension."
      ],
      tools: [
        { name: "Semantic Text Extractor", description: "Performs sentence/paragraph tokenization and calculates text weight relative to core terms." },
        { name: "Thematic Tagging Engine", description: "Detects the underlying genres, business sectors, or technical disciplines mapping to the document." },
        { name: "Readability Optimizer", description: "Simplifies word selection to achieve optimal clear business grade prose." }
      ],
      response: `Here is the Executive Summary of your draft/idea: "${task}"\n\n` +
        `🎯 **Core Vision & Value Proposition**\n` +
        `• **The Hook:** A direct approach focusing on solving a specific, high-friction bottleneck with measurable leverage.\n` +
        `• **Target Target Audience:** Specifically engineered for stakeholders who value speed and lean iterations.\n\n` +
        `⚡ **Key Pillars**\n` +
        `1. **Modular Architecture:** Build fast, decouple dependencies early, and optimize for hot-swapping individual services.\n` +
        `2. **User-Centric Feedback Loops:** Gather real qualitative feedback on day one. Prioritize feature requests strictly based on actual customer workflows.\n\n` +
        `🚀 **Recommended Immediate Action Items**\n` +
        `• Draft a 1-page wireframe mock.\n` +
        `• Define the single core metric (North Star) to measure early experiment success.`
    };
  }

  if (taskLower.includes("checklist") || taskLower.includes("project") || taskLower.includes("todo") || taskLower.includes("plan")) {
    return {
      userGoal: task,
      plan: [
        "Establish clear project scope, constraints (time/budget), and ultimate definition of success.",
        "Map key sequential milestones from initialization through development and post-launch support.",
        "Deconstruct high-level milestones into practical task-based checklists.",
        "Identify critical-path dependencies (e.g., component B cannot begin until component A is styled).",
        "Incorporate a risk mitigation buffer to handle unexpected bugs or deployment changes securely."
      ],
      tools: [
        { name: "Project Breakdown Engine", description: "Calculates task granular structure from abstract objectives." },
        { name: "Dependency Mapper", description: "Discovers critical paths and potential scheduling conflicts." },
        { name: "Progress Tracker Generator", description: "Injects simple visual milestones to chart completion rates." }
      ],
      response: `Here is your tailored Project Checklist for: "${task}"\n\n` +
        `🟩 **Phase 1: Scoping & Setup (Getting Grounded)**\n` +
        `  [ ] Define clear MVP constraints (what is *out* of scope is as crucial as what is *in*).\n` +
        `  [ ] Establish repository structure and initialize styling templates.\n\n` +
        `🛠️ **Phase 2: Core Development (The Build)**\n` +
        `  [ ] Implement the primary functional features (the core engine).\n` +
        `  [ ] Add feedback states, error bounds, and loading animations.\n\n` +
        `🚢 **Phase 3: QA & Deployment**\n` +
        `  [ ] Conduct end-to-end user path testing.\n` +
        `  [ ] Deploy build artifacts onto production server and run a live health check.`
    };
  }

  // General default fallback
  return {
    userGoal: task,
    plan: [
      "Deconstruct user question into key entity relationships and query intents.",
      "Conduct simulated context matching inside dynamic knowledge graphs.",
      "Synthesize reliable answers with direct action steps and real-world considerations.",
      "Format output cleanly in Markdown grids, headers, and organized paragraphs."
    ],
    tools: [
      { name: "General Semantic Analyzer", description: "Parses abstract intent and maps concepts against domain frameworks." },
      { name: "Synthesis Engine", description: "Combines disparate information sources into clean readable answers." }
    ],
    response: `Here is the agent's synthesized response to: "${task}"\n\n` +
      `💡 **Overview Analysis**\n` +
      `You asked to address: *${task}*. A multi-step agent solves this by first decomposing the query, identifying available tool bindings, and running them sequentially.\n\n` +
      `🔍 **Key Insight**\n` +
      `• Focus on taking incremental, validated steps rather than attempting everything at once.\n` +
      `• Emphasize rapid feedback loops and simple, clean, accessible layouts.\n\n` +
      `👉 **Next Recommended Action**\n` +
      `Try refining your query with more specific constraints or target goals (e.g., mentioning deadlines, target audience, or specific technologies) to see the agent generate even deeper, tailored action steps!`
  };
}

// API Route to process the agent flow
app.post("/api/agent/run", async (req, res) => {
  const { task } = req.body;
  if (!task || typeof task !== "string" || task.trim() === "") {
    return res.status(400).json({ error: "Please enter a valid task or question for the AI Agent." });
  }

  // If Gemini is configured, use it! Otherwise, use our high-fidelity simulated response generator.
  if (ai) {
    try {
      console.log(`Executing live Gemini API generative agent breakdown for task: "${task}"`);
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `You are an advanced AI Agent coordinator. The user has requested the following task: "${task}".
Break down how an AI Agent team or autonomous workflow would execute this task. 
Your output MUST be in valid JSON format matching this exact schema:
{
  "userGoal": "A concise restatement of the user's objective",
  "plan": [
    "Step 1 of the agent plan",
    "Step 2 of the agent plan",
    "Step 3 of the agent plan",
    "Step 4 of the agent plan",
    "Step 5 of the agent plan"
  ],
  "tools": [
    { "name": "Tool Name 1", "description": "What it is used for" },
    { "name": "Tool Name 2", "description": "What it is used for" }
  ],
  "response": "Provide a high-quality, actual helpful final response, report, schedule, or text representing the finalized outputs of the agent's work."
}

Do not add any markdown formatting (like \`\`\`json) outside of the valid JSON if possible. Make sure the response is valid, fully-formed JSON. Keep it rich and highly detailed.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              userGoal: { type: Type.STRING },
              plan: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              tools: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    description: { type: Type.STRING }
                  },
                  required: ["name", "description"]
                }
              },
              response: { type: Type.STRING }
            },
            required: ["userGoal", "plan", "tools", "response"]
          }
        }
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text.trim());
        return res.json({ ...parsed, mode: "live" });
      } else {
        throw new Error("Empty response received from Gemini.");
      }
    } catch (err: any) {
      console.error("Gemini Live API failed or parse error, fallback to simulated response:", err);
      // Fallback gracefully so the UI still displays beautiful simulated agent results
      const simulated = getSimulatedWorkflow(task);
      return res.json({ 
        ...simulated, 
        mode: "simulation", 
        statusMessage: "Demo mode response generated successfully." 
      });
    }
  } else {
    // Return high-fidelity simulated response directly
    const simulated = getSimulatedWorkflow(task);
    return res.json({ 
      ...simulated, 
      mode: "simulation", 
      statusMessage: "Demo mode response generated successfully." 
    });
  }
});

async function startServer() {
  // Serve frontend assets
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Start Server on PORT 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Day 1 Agent Demo server is active and running on http://localhost:${PORT}`);
  });
}

startServer();
