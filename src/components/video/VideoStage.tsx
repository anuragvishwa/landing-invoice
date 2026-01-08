"use client";

import { AnimatePresence } from "framer-motion";
import { VideoOrchestrator, SceneProps } from "@/lib/video";
import { SceneTransition } from "./SceneTransition";
import { IntroScene } from "./scenes/IntroScene";
import { SendFollowupScene } from "./scenes/SendFollowupScene";
import { CashGapAlertScene } from "./scenes/CashGapAlertScene";
import { EscalateInvoiceScene } from "./scenes/EscalateInvoiceScene";
import { OutroScene } from "./scenes/OutroScene";

interface VideoStageProps {
  orchestrator: VideoOrchestrator;
}

export function VideoStage({ orchestrator }: VideoStageProps) {
  const {
    currentSceneId,
    currentSceneTime,
    currentPhase,
    currentAction,
  } = orchestrator;

  const sceneProps: SceneProps = {
    sceneTime: currentSceneTime,
    phase: currentPhase,
    currentAction,
    isActive: true,
  };

  const renderScene = () => {
    switch (currentSceneId) {
      case "intro":
        return <IntroScene key="intro" {...sceneProps} />;
      case "send-followup":
        return <SendFollowupScene key="send-followup" {...sceneProps} />;
      case "cash-gap-alert":
        return <CashGapAlertScene key="cash-gap-alert" {...sceneProps} />;
      case "escalate-invoice":
        return <EscalateInvoiceScene key="escalate-invoice" {...sceneProps} />;
      case "outro":
        return <OutroScene key="outro" {...sceneProps} />;
      default:
        return null;
    }
  };

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <AnimatePresence mode="wait">
        <SceneTransition key={currentSceneId}>
          {renderScene()}
        </SceneTransition>
      </AnimatePresence>
    </div>
  );
}
