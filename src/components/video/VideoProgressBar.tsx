"use client";

import { motion } from "framer-motion";
import { VideoOrchestrator } from "@/lib/video";
import { videoScript, sceneLabels, getSceneStartTime } from "@/lib/video/script";

interface VideoProgressBarProps {
  orchestrator: VideoOrchestrator;
}

export function VideoProgressBar({ orchestrator }: VideoProgressBarProps) {
  const { currentTime, progress, seekTo } = orchestrator;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const seekTime = percentage * videoScript.totalDuration;
    seekTo(seekTime);
  };

  // Calculate scene segments for visual markers
  const sceneSegments = videoScript.scenes.map((scene) => ({
    id: scene.id,
    label: sceneLabels[scene.id] || scene.id,
    startPercent: getSceneStartTime(scene.id) / videoScript.totalDuration,
    widthPercent: scene.duration / videoScript.totalDuration,
  }));

  return (
    <div className="absolute bottom-0 left-0 right-0 p-4 z-40">
      {/* Scene labels */}
      <div className="flex mb-2">
        {sceneSegments.map((segment) => (
          <div
            key={segment.id}
            className="text-xs text-white/60 overflow-hidden"
            style={{ width: `${segment.widthPercent * 100}%` }}
          >
            <span className="truncate block px-1">{segment.label}</span>
          </div>
        ))}
      </div>

      {/* Progress bar container */}
      <div
        className="relative h-2 bg-white/10 rounded-full cursor-pointer overflow-hidden backdrop-blur-sm"
        onClick={handleClick}
      >
        {/* Scene segment dividers */}
        {sceneSegments.slice(0, -1).map((segment) => (
          <div
            key={segment.id}
            className="absolute top-0 bottom-0 w-px bg-white/20"
            style={{ left: `${(segment.startPercent + segment.widthPercent) * 100}%` }}
          />
        ))}

        {/* Progress fill */}
        <motion.div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
          style={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.1 }}
        />

        {/* Playhead indicator */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"
          style={{ left: `${progress * 100}%`, marginLeft: "-6px" }}
          transition={{ duration: 0.1 }}
        />
      </div>

      {/* Time display */}
      <div className="flex justify-between mt-2 text-xs text-white/60">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(videoScript.totalDuration)}</span>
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
