import { VideoScript, VideoScene } from "./types";

// CashFlowAI Demo Video Script
// Total duration: 64 seconds (64000ms)
// Target: 60fps, 1920x1080

const introScene: VideoScene = {
  id: "intro",
  duration: 5000, // 5 seconds
  transition: "fade",
  actions: [
    {
      id: "logo-appear",
      phase: "entering",
      startTime: 0,
      duration: 2000,
    },
    {
      id: "tagline-appear",
      phase: "setup",
      startTime: 2000,
      duration: 2000,
    },
    {
      id: "transition-out",
      phase: "exiting",
      startTime: 4500,
      duration: 500,
    },
  ],
};

const sendFollowupScene: VideoScene = {
  id: "send-followup",
  duration: 18000, // 18 seconds
  transition: "slide-left",
  actions: [
    // User types question
    {
      id: "user-question",
      phase: "user-input",
      startTime: 500,
      duration: 2000,
      data: { text: "Send follow-up to Acme Corp" },
    },
    // Show options
    {
      id: "show-options",
      phase: "ai-responding",
      startTime: 2500,
      duration: 1500,
    },
    // Select "Execute action"
    {
      id: "select-option",
      phase: "ai-responding",
      startTime: 4000,
      duration: 500,
    },
    // AI scanning/analyzing
    {
      id: "analyzing",
      phase: "ai-analyzing",
      startTime: 4500,
      duration: 2000,
    },
    // Step 1: Finding invoice
    {
      id: "step-1-finding",
      phase: "executing",
      startTime: 6500,
      duration: 2000,
      data: { step: 1, label: "Finding Acme Corp invoice" },
    },
    // Navigate to invoice detail
    {
      id: "navigate-detail",
      phase: "executing",
      startTime: 8500,
      duration: 1500,
      data: { screen: "invoice-detail" },
    },
    // Step 2: Analyzing history
    {
      id: "step-2-analyzing",
      phase: "executing",
      startTime: 10000,
      duration: 2000,
      data: { step: 2, label: "Analyzing payment history" },
    },
    // Step 3: Generating reminder
    {
      id: "step-3-generating",
      phase: "executing",
      startTime: 12000,
      duration: 2000,
      data: { step: 3, label: "Generating friendly reminder" },
    },
    // Progress bar fills
    {
      id: "progress-fill",
      phase: "executing",
      startTime: 14000,
      duration: 2000,
    },
    // Success state
    {
      id: "success",
      phase: "success",
      startTime: 16000,
      duration: 2000,
      data: { message: "Reminder sent!" },
    },
  ],
};

const cashGapAlertScene: VideoScene = {
  id: "cash-gap-alert",
  duration: 18000, // 18 seconds
  transition: "slide-left",
  actions: [
    // User types question
    {
      id: "user-question",
      phase: "user-input",
      startTime: 500,
      duration: 2000,
      data: { text: "Show me cash gap alerts" },
    },
    // Show options
    {
      id: "show-options",
      phase: "ai-responding",
      startTime: 2500,
      duration: 1000,
    },
    // Select option
    {
      id: "select-option",
      phase: "ai-responding",
      startTime: 3500,
      duration: 500,
    },
    // AI analyzing
    {
      id: "analyzing",
      phase: "ai-analyzing",
      startTime: 4000,
      duration: 2000,
    },
    // Step 1: Scanning payments
    {
      id: "step-1-scanning",
      phase: "executing",
      startTime: 6000,
      duration: 2000,
      data: { step: 1, label: "Scanning upcoming payments" },
    },
    // Navigate to cash-gap view
    {
      id: "navigate-cash-gap",
      phase: "executing",
      startTime: 8000,
      duration: 1000,
      data: { screen: "cash-gap" },
    },
    // Step 2: Analyzing runway
    {
      id: "step-2-analyzing",
      phase: "executing",
      startTime: 9000,
      duration: 2000,
      data: { step: 2, label: "Analyzing cash runway" },
    },
    // Step 3: Generating recommendations
    {
      id: "step-3-recommendations",
      phase: "executing",
      startTime: 11000,
      duration: 2000,
      data: { step: 3, label: "Generating recommendations" },
    },
    // Chart animation
    {
      id: "chart-animate",
      phase: "executing",
      startTime: 13000,
      duration: 2000,
      data: { shortfall: -8200 },
    },
    // Success state
    {
      id: "success",
      phase: "success",
      startTime: 15000,
      duration: 3000,
      data: { message: "Action plan created!" },
    },
  ],
};

const escalateInvoiceScene: VideoScene = {
  id: "escalate-invoice",
  duration: 18000, // 18 seconds
  transition: "slide-left",
  actions: [
    // User types question
    {
      id: "user-question",
      phase: "user-input",
      startTime: 500,
      duration: 2000,
      data: { text: "Escalate overdue invoice" },
    },
    // Show options
    {
      id: "show-options",
      phase: "ai-responding",
      startTime: 2500,
      duration: 1000,
    },
    // Select option
    {
      id: "select-option",
      phase: "ai-responding",
      startTime: 3500,
      duration: 500,
    },
    // AI analyzing
    {
      id: "analyzing",
      phase: "ai-analyzing",
      startTime: 4000,
      duration: 2000,
    },
    // Step 1: Identifying overdue
    {
      id: "step-1-identifying",
      phase: "executing",
      startTime: 6000,
      duration: 2000,
      data: { step: 1, label: "Identifying overdue invoices" },
    },
    // Navigate to invoice detail
    {
      id: "navigate-detail",
      phase: "executing",
      startTime: 8000,
      duration: 1000,
      data: { screen: "invoice-detail", daysOverdue: 14 },
    },
    // Step 2: Checking follow-ups
    {
      id: "step-2-checking",
      phase: "executing",
      startTime: 9000,
      duration: 2500,
      data: { step: 2, label: "Checking previous follow-ups" },
    },
    // Navigate to escalation view
    {
      id: "navigate-escalation",
      phase: "executing",
      startTime: 11500,
      duration: 500,
      data: { screen: "escalation" },
    },
    // Step 3: Escalating
    {
      id: "step-3-escalating",
      phase: "executing",
      startTime: 12000,
      duration: 3000,
      data: { step: 3, label: "Escalating to phone call" },
    },
    // Success state
    {
      id: "success",
      phase: "success",
      startTime: 15000,
      duration: 3000,
      data: { message: "Escalation scheduled!" },
    },
  ],
};

const outroScene: VideoScene = {
  id: "outro",
  duration: 5000, // 5 seconds
  transition: "fade",
  actions: [
    {
      id: "headline-appear",
      phase: "entering",
      startTime: 0,
      duration: 1500,
      data: { text: "Stop Chasing Invoices. Start Collecting Them." },
    },
    {
      id: "cta-appear",
      phase: "setup",
      startTime: 1500,
      duration: 1500,
    },
    {
      id: "logo-appear",
      phase: "setup",
      startTime: 3000,
      duration: 2000,
    },
  ],
};

export const videoScript: VideoScript = {
  totalDuration: 64000, // 64 seconds
  fps: 60,
  resolution: { width: 1920, height: 1080 },
  scenes: [
    introScene,
    sendFollowupScene,
    cashGapAlertScene,
    escalateInvoiceScene,
    outroScene,
  ],
};

// Helper to get cumulative start time for a scene
export function getSceneStartTime(sceneId: string): number {
  let cumulative = 0;
  for (const scene of videoScript.scenes) {
    if (scene.id === sceneId) {
      return cumulative;
    }
    cumulative += scene.duration;
  }
  return 0;
}

// Helper to get scene by time
export function getSceneAtTime(time: number): {
  scene: VideoScene;
  sceneTime: number;
} | null {
  let cumulative = 0;
  for (const scene of videoScript.scenes) {
    if (time >= cumulative && time < cumulative + scene.duration) {
      return {
        scene,
        sceneTime: time - cumulative,
      };
    }
    cumulative += scene.duration;
  }
  return null;
}

// Helper to get current action within a scene
export function getCurrentAction(
  scene: VideoScene,
  sceneTime: number
): import("./types").VideoAction | null {
  for (const action of scene.actions) {
    if (
      sceneTime >= action.startTime &&
      sceneTime < action.startTime + action.duration
    ) {
      return action;
    }
  }
  return null;
}

// Scene labels for progress bar
export const sceneLabels: Record<string, string> = {
  intro: "Intro",
  "send-followup": "Send Follow-up",
  "cash-gap-alert": "Cash Gap Alert",
  "escalate-invoice": "Escalate Invoice",
  outro: "Outro",
};
