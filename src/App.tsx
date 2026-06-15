import React, { useState } from "react";
import { 
  Sparkles, 
  Play, 
  BookOpen, 
  FileText, 
  CheckSquare, 
  ChevronRight, 
  Cpu, 
  HelpCircle, 
  RefreshCw,
  Layers,
  Wrench,
  CheckCircle,
  AlertCircle
} from "lucide-react";

interface Tool {
  name: string;
  description: string;
}

interface WorkflowResponse {
  userGoal: string;
  plan: string[];
  tools: Tool[];
  response: string;
  mode: "live" | "simulation";
  warning?: string;
  statusMessage?: string;
}

export default function App() {
  const [taskInput, setTaskInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [workflow, setWorkflow] = useState<WorkflowResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Suggested quick prompts
  const examples = [
    {
      title: "Plan my study schedule",
      desc: "Prepare for final exams",
      prompt: "Plan my study schedule for a 10-day intensive machine learning exam sprint",
      icon: BookOpen,
      color: "bg-blue-50 text-blue-600 border-blue-100 hover:border-blue-300 hover:bg-blue-100/50"
    },
    {
      title: "Summarize a document idea",
      desc: "Analyze startup pitch drafts",
      prompt: "Summarize a document idea for an automatic micro-SaaS pricing tracker",
      icon: FileText,
      color: "bg-emerald-50 text-emerald-600 border-emerald-100 hover:border-emerald-300 hover:bg-emerald-100/50"
    },
    {
      title: "Create a project checklist",
      desc: "Build responsive websites",
      prompt: "Create a project checklist for designing and shipping a polished mobile-first e-commerce MVP",
      icon: CheckSquare,
      color: "bg-amber-50 text-amber-600 border-amber-100 hover:border-amber-300 hover:bg-amber-100/50"
    }
  ];

  const handleExampleClick = (prompt: string) => {
    setTaskInput(prompt);
  };

  const runAgentWorkflow = async (taskString: string) => {
    const activeTask = taskString || taskInput;
    if (!activeTask.trim()) {
      setError("Please write an agent task, goal, or question to begin.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setWorkflow(null);
    setActiveStep(1); // Set step to plan phase initially for progress indicators

    try {
      const response = await fetch("/api/agent/run", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ task: activeTask }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || "The server failed to complete the agent loop.");
      }

      const data: WorkflowResponse = await response.json();
      setWorkflow(data);
      
      // Simulate an agent processing cascade for supreme visual satisfaction
      setActiveStep(1);
      setTimeout(() => setActiveStep(2), 700);
      setTimeout(() => setActiveStep(3), 1400);
      setTimeout(() => setActiveStep(4), 2100);

    } catch (err: any) {
      console.error(err);
      setError(err?.message || "An unexpected network or gateway error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-800 antialiased font-sans">
      
      {/* Decorative colored glow bar at the absolute top */}
      <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-emerald-500"></div>

      {/* Main Container */}
      <main className="max-w-5xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 flex-grow">
        
        {/* Header Branding */}
        <header className="mb-10 text-center sm:text-left flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 font-mono text-xs font-semibold uppercase tracking-wider mb-2.5">
              <Sparkles className="h-3 w-3 text-indigo-500 animate-spin-slow" /> Day 1: agentic architectures
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 font-display tracking-tight">
              Day 1 AI Agent Demo
            </h1>
            <p className="text-slate-500 mt-1 sm:text-lg max-w-2xl font-light">
              Experience the inner workings of an autonomous AI workflow. Input any prompt or request, and observe the sequential reasoning path.
            </p>
          </div>
          <div className="flex items-center gap-3 justify-center sm:justify-start">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div className="text-xs font-mono text-slate-500 bg-white border border-slate-200 rounded-md px-2.5 py-1 shadow-xs">
              PORT: <span className="font-semibold text-slate-900">3000 (Active)</span>
            </div>
          </div>
        </header>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls & Prompt Building Section (Left or Top) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6 relative overflow-hidden transition-all duration-300 hover:shadow-lg">
              <div className="absolute top-0 left-0 right-0 h-1 bg-indigo-500"></div>
              
              <h2 className="text-lg font-semibold text-slate-900 font-display flex items-center gap-2 mb-4">
                <Cpu className="h-4 w-4 text-indigo-500" />
                Initialize Agent Run
              </h2>

              {/* Text Input Block */}
              <div className="space-y-3">
                <label htmlFor="task-input-field" className="block text-xs font-semibold uppercase tracking-wide text-slate-500 font-mono">
                  Enter Your Goal or Mission
                </label>
                <div className="relative">
                  <textarea
                    id="task-input-field"
                    rows={4}
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    placeholder="e.g. Help me optimize my morning routines during remote software development jobs..."
                    className="w-full text-sm block rounded-xl border border-slate-200 bg-slate-50/50 p-4 pb-12 text-slate-900 shadow-inner hover:bg-slate-50/20 focus:border-indigo-500 focus:bg-white focus:ring-3 focus:ring-indigo-100 transition-all outline-none"
                    disabled={isLoading}
                  />
                  
                  {/* Word count or small indicator inside the textarea area */}
                  <div className="absolute bottom-3 right-3 flex items-center gap-2">
                    {taskInput && (
                      <button 
                        onClick={() => setTaskInput("")}
                        className="text-xs text-slate-400 hover:text-slate-600 font-medium px-2 py-1 rounded hover:bg-slate-100"
                        title="Clear Input"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Submitting Trigger Button */}
                <button
                  id="run-agent-btn"
                  onClick={() => runAgentWorkflow(taskInput)}
                  disabled={isLoading || !taskInput.trim()}
                  className={`w-full relative overflow-hidden flex items-center justify-center gap-2 rounded-xl py-3.5 px-6 font-medium text-white shadow-md active:scale-98 transition-all ${
                    isLoading || !taskInput.trim()
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed shadow-none"
                      : "bg-indigo-650 hover:bg-indigo-700 text-white shadow-indigo-200 hover:shadow-lg hover:shadow-indigo-100 cursor-pointer"
                  }`}
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin text-white" />
                      <span>Synthesizing Agent Workflow...</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current text-white/95" />
                      <span className="font-semibold">Run Agent Workflow</span>
                    </>
                  )}
                </button>
              </div>

              {/* Error Alert Box */}
              {error && (
                <div id="error-banner" className="mt-4 p-3.5 bg-red-55 border border-red-100 rounded-xl flex items-start gap-2.5 text-sm text-red-700 animate-fadeIn">
                  <AlertCircle className="h-4 w-4 mt-0.5 text-red-600 flex-shrink-0" />
                  <div>
                    <span className="font-semibold">Action Required:</span> {error}
                  </div>
                </div>
              )}
            </div>

            {/* Quick-Start Examples Panel */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-md p-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 font-mono mb-3.5 flex items-center gap-1.5">
                <HelpCircle className="h-3.5 w-3.5" />
                Select a Day 1 Example
              </h3>
              <div className="space-y-3">
                {examples.map((ex, idx) => {
                  const ExampleIcon = ex.icon;
                  return (
                    <button
                      key={idx}
                      id={`example-btn-${idx}`}
                      onClick={() => {
                        handleExampleClick(ex.prompt);
                        runAgentWorkflow(ex.prompt);
                      }}
                      disabled={isLoading}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all duration-200 select-none ${ex.color} ${
                        isLoading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                      }`}
                    >
                      <div className="p-2 bg-white rounded-lg shadow-xs flex-shrink-0">
                        <ExampleIcon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-slate-800 tracking-tight leading-tight">
                          {ex.title}
                        </div>
                        <div className="text-xs text-slate-500 font-light mt-0.5 whitespace-nowrap overflow-hidden text-overflow-ellipsis">
                          {ex.desc}
                        </div>
                      </div>
                      <ChevronRight className="h-4 w-4 ml-auto self-center opacity-40 hover:opacity-100" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dynamic Workflow Stage Visualization (Right or Bottom) */}
          <div className="lg:col-span-7">
            
            {/* Empty or Initial State Screen */}
            {!workflow && !isLoading && (
              <div id="empty-state-view" className="bg-slate-100/50 border-2 border-dashed border-slate-300/70 rounded-2xl p-10 text-center flex flex-col items-center justify-center min-h-[440px]">
                <div className="p-3 bg-white rounded-full shadow-sm text-slate-400 mb-4 animate-bounce">
                  <Cpu className="h-8 w-8 text-indigo-400" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-display">Awaiting Agent Instructions</h3>
                <p className="text-slate-500 text-sm max-w-md mt-2 font-light">
                  No active process running. Write a customized goal in the text input on the left or select an example prompt to launch the agent workflow sequence!
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-slate-500 font-mono">
                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> User Goal
                  </div>
                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> Master Plan
                  </div>
                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> Action Tools
                  </div>
                  <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span> Final Synthesis
                  </div>
                </div>
              </div>
            )}

            {/* Processing/Loading Animation Steps */}
            {isLoading && !workflow && (
              <div id="loading-state-view" className="bg-white border border-slate-200 shadow-md rounded-2xl p-6 sm:p-8 space-y-6 min-h-[440px] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                      <RefreshCw className="h-5 w-5 animate-spin text-indigo-500" />
                      <span className="font-semibold text-slate-900 font-display">Agent Controller Running</span>
                    </div>
                    <span className="text-xs bg-indigo-50 text-indigo-600 font-mono px-2.5 py-1 rounded-md font-semibold">
                      PLANNING ON-THE-FLY
                    </span>
                  </div>

                  <div className="space-y-5">
                    {/* Simulated Steps Loading Visualizer */}
                    <div className="flex gap-4 items-start opacity-100 transition-opacity">
                      <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                        1
                      </div>
                      <div className="space-y-1.5 flex-1 pt-0.5">
                        <div className="text-sm font-semibold text-slate-800">Interpreting User Goal & Intent</div>
                        <div className="h-2 w-11/12 bg-slate-100 rounded-sm overflow-hidden relative">
                          <div className="absolute top-0 bottom-0 left-0 bg-indigo-500 w-1/3 animate-pulse rounded-sm"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start opacity-60">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                        2
                      </div>
                      <div className="space-y-1 px-1 flex-grow pt-0.5">
                        <div className="text-sm font-semibold text-slate-600">Drafting Task Execution Plan</div>
                        <div className="h-1.5 w-1/2 bg-slate-100 rounded-sm"></div>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start opacity-40">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                        3
                      </div>
                      <div className="space-y-1 px-1 flex-grow pt-0.5">
                        <div className="text-sm font-semibold text-slate-600">Selecting and Loading Dynamic Tools</div>
                        <div className="h-1.5 w-1/3 bg-slate-100 rounded-sm"></div>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start opacity-30">
                      <div className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center text-xs font-bold font-mono shrink-0">
                        4
                      </div>
                      <div className="space-y-1 px-1 flex-grow pt-0.5">
                        <div className="text-sm font-semibold text-slate-600">Synthesizing Final System Results</div>
                        <div className="h-1.5 w-2/3 bg-slate-100 rounded-sm"></div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 text-center text-xs text-slate-400 italic">
                  Invoking server-side Gemini 3.5 models to break down custom planning schemas...
                </div>
              </div>
            )}

            {/* Compiled Completed Workflow Result */}
            {workflow && (
              <div id="workflow-results-view" className="space-y-6 animate-fadeIn">
                
                {/* Master Card Frame */}
                <div className="bg-white border border-slate-200 shadow-md rounded-2xl overflow-hidden">
                  
                  {/* Status Ring / Header Block */}
                  <div className="bg-slate-900 text-white p-5 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
                      <div>
                        <span className="block text-xs uppercase tracking-widest text-slate-400 font-mono font-bold">Execution Trace</span>
                        <h3 className="font-display font-semibold text-sm">Agent Breakdown Complete</h3>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-mono px-2.5 py-1 rounded-md text-nowrap select-none font-semibold ${
                        workflow.mode === "live" ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                      }`}>
                        {workflow.mode === "live" ? "⚡ Gemini Live API" : "🤖 Local Simulation"}
                      </span>
                    </div>
                  </div>

                  {workflow.statusMessage && (
                    <div className="bg-emerald-50/70 text-emerald-800 text-xs px-4 py-2.5 border-b border-emerald-200/60 font-medium flex items-center gap-1.5">
                      <CheckCircle className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                      <span>{workflow.statusMessage}</span>
                    </div>
                  )}

                  {workflow.warning && (
                    <div className="bg-amber-50 text-amber-800 text-xs px-4 py-2 border-b border-amber-200/60 font-medium flex items-center gap-1.5">
                      <AlertCircle className="h-3.5 w-3.5 text-amber-600 flex-shrink-0" />
                      <span>{workflow.warning}</span>
                    </div>
                  )}

                  {/* Flow Trace Contents */}
                  <div className="p-6 space-y-8 bg-white">
                    
                    {/* TRACE 1: USER GOAL */}
                    <div id="trace-group-goal" className={`group relative pl-7 border-l-2 transition-all duration-300 ${
                      activeStep >= 1 ? "border-indigo-500" : "border-slate-200"
                    }`}>
                      <div className={`absolute -left-3 top-0 h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
                        activeStep >= 1 ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        1
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs uppercase tracking-wide text-indigo-500 font-mono font-bold">1. Verified User Goal</span>
                        <blockquote className="text-base text-slate-800 font-medium leading-relaxed bg-slate-50 border-l-4 border-slate-300 p-3 rounded-r-lg">
                          &ldquo;{workflow.userGoal}&rdquo;
                        </blockquote>
                      </div>
                    </div>

                    {/* TRACE 2: AGENT PLAN */}
                    <div id="trace-group-plan" className={`group relative pl-7 border-l-2 transition-all duration-300 ${
                      activeStep >= 2 ? "border-indigo-500" : "border-slate-200"
                    }`}>
                      <div className={`absolute -left-3 top-0 h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
                        activeStep >= 2 ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        2
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <span className={`${
                            activeStep >= 2 ? "text-indigo-500" : "text-slate-400 font-light"
                          } text-xs uppercase tracking-wide font-mono font-bold`}>
                            2. Agent Strategy & Master Plan
                          </span>
                        </div>

                        {activeStep < 2 ? (
                          <div className="h-8 bg-slate-50 animate-pulse rounded-lg"></div>
                        ) : (
                          <div className="space-y-2.5">
                            {workflow.plan.map((step, idx) => (
                              <div key={idx} className="flex gap-2.5 items-start text-sm text-slate-700 animate-slideUp">
                                <span className="mt-1 font-mono text-xs font-semibold text-slate-400">
                                  [{idx + 1}]
                                </span>
                                <p className="leading-relaxed font-light">{step}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* TRACE 3: TOOLS AND ACTIONS */}
                    <div id="trace-group-tools" className={`group relative pl-7 border-l-2 transition-all duration-300 ${
                      activeStep >= 3 ? "border-indigo-500" : "border-slate-200"
                    }`}>
                      <div className={`absolute -left-3 top-0 h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
                        activeStep >= 3 ? "bg-indigo-500 border-indigo-500 text-white" : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        3
                      </div>
                      <div className="space-y-3">
                        <span className={`${
                          activeStep >= 3 ? "text-indigo-500" : "text-slate-400"
                        } text-xs uppercase tracking-wide font-mono font-bold`}>
                          3. Loaded Integration Tools
                        </span>

                        {activeStep < 3 ? (
                          <div className="h-8 bg-slate-50 animate-pulse rounded-lg"></div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                            {workflow.tools.map((tool, idx) => (
                              <div 
                                key={idx} 
                                className="border border-slate-200 bg-slate-50/50 p-3 rounded-xl hover:border-slate-350 transition-all duration-200"
                              >
                                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 font-mono">
                                  <Wrench className="h-3.5 w-3.5 text-slate-500" />
                                  {tool.name}
                                </div>
                                <p className="text-xs text-slate-500 font-light mt-1.5 leading-normal">
                                  {tool.description}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* TRACE 4: FINAL RESPONSE OUTCOME */}
                    <div id="trace-group-response" className={`group relative pl-7 transition-all duration-300`}>
                      <div className={`absolute -left-3 top-0 h-6 w-6 rounded-full border-2 flex items-center justify-center text-xs font-mono font-bold transition-all duration-300 ${
                        activeStep >= 4 ? "bg-emerald-500 border-emerald-500 text-white" : "bg-white border-slate-200 text-slate-400"
                      }`}>
                        {activeStep >= 4 ? <CheckCircle className="h-3 w-3" /> : "4"}
                      </div>
                      <div className="space-y-3">
                        <span className={`${
                          activeStep >= 4 ? "text-emerald-600" : "text-slate-400"
                        } text-xs uppercase tracking-wide font-mono font-bold`}>
                          4. Synthesized Final Response
                        </span>

                        {activeStep < 4 ? (
                          <div className="h-24 bg-slate-50 animate-pulse rounded-lg"></div>
                        ) : (
                          <div className="bg-emerald-50/45 border border-emerald-100 rounded-2xl p-5 sm:p-6 text-sm text-slate-800 leading-relaxed space-y-4 shadow-sm">
                            <div className="whitespace-pre-line font-light">
                              {workflow.response}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Restart Loop / Run Another Trigger Button */}
                <div className="flex justify-end">
                  <button
                    onClick={() => {
                      setTaskInput("");
                      setWorkflow(null);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-lg hover:bg-indigo-100 outline-none transition-all cursor-pointer"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Reset Dashboard
                  </button>
                </div>

              </div>
            )}
          </div>

        </div>

      </main>

      {/* Course Footnote footer */}
      <footer className="w-full bg-white border-t border-slate-200/80 py-5 mt-16 text-center shadow-inner">
        <p className="text-xs sm:text-sm text-slate-500 font-light tracking-wide px-4">
          Built for <span className="font-semibold text-slate-800 font-display">Kaggle 5-Day AI Agents Intensive Vibe Coding Course</span> with Google - Day 1
        </p>
      </footer>

    </div>
  );
}
