// Video orchestration types for CashFlowAI demo video

export type SceneId =
  | "intro"
  | "send-followup"
  | "cash-gap-alert"
  | "escalate-invoice"
  | "outro";

export type ActionPhase =
  | "entering"
  | "setup"
  | "user-input"
  | "ai-analyzing"
  | "ai-responding"
  | "executing"
  | "success"
  | "exiting";

export interface VideoAction {
  id: string;
  phase: ActionPhase;
  startTime: number; // ms from scene start
  duration: number; // ms
  data?: Record<string, unknown>;
}

export interface VideoScene {
  id: SceneId;
  duration: number; // ms
  actions: VideoAction[];
  transition?: TransitionType;
}

export type TransitionType =
  | "fade"
  | "slide-left"
  | "slide-right"
  | "zoom"
  | "morph";

export interface VideoScript {
  totalDuration: number; // ms
  fps: number;
  resolution: { width: number; height: number };
  scenes: VideoScene[];
}

export interface OrchestratorState {
  isPlaying: boolean;
  currentTime: number; // ms
  currentSceneId: SceneId;
  currentSceneTime: number; // ms from current scene start
  currentPhase: ActionPhase;
  currentAction: VideoAction | null;
  progress: number; // 0-1
}

export interface VideoOrchestrator extends OrchestratorState {
  play: () => void;
  pause: () => void;
  reset: () => void;
  seekTo: (time: number) => void;
}

export interface SceneProps {
  sceneTime: number;
  phase: ActionPhase;
  currentAction: VideoAction | null;
  isActive: boolean;
}
