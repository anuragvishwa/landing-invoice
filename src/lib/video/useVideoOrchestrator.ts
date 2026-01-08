"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import {
  VideoOrchestrator,
  OrchestratorState,
  SceneId,
  ActionPhase,
  VideoAction,
} from "./types";
import { videoScript, getSceneAtTime, getCurrentAction } from "./script";

const initialState: OrchestratorState = {
  isPlaying: false,
  currentTime: 0,
  currentSceneId: "intro",
  currentSceneTime: 0,
  currentPhase: "entering",
  currentAction: null,
  progress: 0,
};

export function useVideoOrchestrator(): VideoOrchestrator {
  const [state, setState] = useState<OrchestratorState>(initialState);
  const frameRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  // Calculate state based on elapsed time
  const calculateState = useCallback((elapsed: number): Partial<OrchestratorState> => {
    const sceneData = getSceneAtTime(elapsed);

    if (!sceneData) {
      // Video ended
      return {
        currentTime: videoScript.totalDuration,
        progress: 1,
        isPlaying: false,
      };
    }

    const { scene, sceneTime } = sceneData;
    const action = getCurrentAction(scene, sceneTime);
    const phase: ActionPhase = action?.phase || "setup";

    return {
      currentTime: elapsed,
      currentSceneId: scene.id as SceneId,
      currentSceneTime: sceneTime,
      currentPhase: phase,
      currentAction: action,
      progress: elapsed / videoScript.totalDuration,
    };
  }, []);

  // Animation frame loop
  const tick = useCallback(() => {
    const elapsed = performance.now() - startTimeRef.current;

    if (elapsed >= videoScript.totalDuration) {
      // Video completed
      setState((prev) => ({
        ...prev,
        ...calculateState(videoScript.totalDuration),
        isPlaying: false,
      }));
      return;
    }

    const newState = calculateState(elapsed);
    setState((prev) => ({ ...prev, ...newState }));
    frameRef.current = requestAnimationFrame(tick);
  }, [calculateState]);

  // Play function
  const play = useCallback(() => {
    if (state.isPlaying) return;

    // If at the end, reset first
    if (state.currentTime >= videoScript.totalDuration) {
      startTimeRef.current = performance.now();
      pausedTimeRef.current = 0;
    } else {
      // Resume from paused position
      startTimeRef.current = performance.now() - pausedTimeRef.current;
    }

    setState((prev) => ({ ...prev, isPlaying: true }));
    frameRef.current = requestAnimationFrame(tick);
  }, [state.isPlaying, state.currentTime, tick]);

  // Pause function
  const pause = useCallback(() => {
    if (!state.isPlaying) return;

    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    pausedTimeRef.current = state.currentTime;
    setState((prev) => ({ ...prev, isPlaying: false }));
  }, [state.isPlaying, state.currentTime]);

  // Reset function
  const reset = useCallback(() => {
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    pausedTimeRef.current = 0;
    setState(initialState);
  }, []);

  // Seek to specific time
  const seekTo = useCallback(
    (time: number) => {
      const clampedTime = Math.max(0, Math.min(time, videoScript.totalDuration));

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      const newState = calculateState(clampedTime);
      pausedTimeRef.current = clampedTime;

      if (state.isPlaying) {
        startTimeRef.current = performance.now() - clampedTime;
        frameRef.current = requestAnimationFrame(tick);
      }

      setState((prev) => ({
        ...prev,
        ...newState,
        currentTime: clampedTime,
      }));
    },
    [calculateState, state.isPlaying, tick]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return {
    ...state,
    play,
    pause,
    reset,
    seekTo,
  };
}
