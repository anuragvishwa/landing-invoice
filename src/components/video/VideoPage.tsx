"use client";

import { useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Play, Pause, RotateCcw } from "lucide-react";
import { useVideoOrchestrator } from "@/lib/video";
import { VideoStage } from "./VideoStage";
import { VideoProgressBar } from "./VideoProgressBar";

export function VideoPage() {
  const orchestrator = useVideoOrchestrator();

  // Auto-play after 1 second
  useEffect(() => {
    const timer = setTimeout(() => {
      orchestrator.play();
    }, 1000);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keyboard controls
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case " ":
          e.preventDefault();
          if (orchestrator.isPlaying) {
            orchestrator.pause();
          } else {
            orchestrator.play();
          }
          break;
        case "r":
        case "R":
          orchestrator.reset();
          break;
      }
    },
    [orchestrator]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="relative w-screen h-screen bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 overflow-hidden">
      {/* Main stage area */}
      <VideoStage orchestrator={orchestrator} />

      {/* Progress bar */}
      <VideoProgressBar orchestrator={orchestrator} />

      {/* Developer controls (top-right) */}
      <div className="absolute top-4 right-4 flex items-center gap-2 z-50">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() =>
            orchestrator.isPlaying ? orchestrator.pause() : orchestrator.play()
          }
          className="p-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors"
        >
          {orchestrator.isPlaying ? (
            <Pause className="w-5 h-5 text-white" />
          ) : (
            <Play className="w-5 h-5 text-white" />
          )}
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={orchestrator.reset}
          className="p-3 bg-white/10 backdrop-blur-sm rounded-xl hover:bg-white/20 transition-colors"
        >
          <RotateCcw className="w-5 h-5 text-white" />
        </motion.button>

        <div className="px-3 py-2 bg-white/10 backdrop-blur-sm rounded-xl">
          <span className="text-sm text-white/80 font-mono">
            {formatTime(orchestrator.currentTime)}
          </span>
        </div>
      </div>

      {/* Keyboard hints */}
      <div className="absolute bottom-20 right-4 flex items-center gap-3 text-xs text-white/40">
        <span>
          <kbd className="px-2 py-1 bg-white/10 rounded">Space</kbd> Play/Pause
        </span>
        <span>
          <kbd className="px-2 py-1 bg-white/10 rounded">R</kbd> Reset
        </span>
      </div>
    </div>
  );
}

function formatTime(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
}
