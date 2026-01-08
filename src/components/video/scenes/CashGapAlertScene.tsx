"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  DollarSign,
  Clock,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Calendar,
  ArrowRight,
} from "lucide-react";
import { SceneProps } from "@/lib/video";
import { CommandBar, AIOverlay, SuccessSparkles } from "../shared";

const fullText = "Show me cash gap alerts";

const steps = [
  { label: "Scanning upcoming payments", status: "pending" as const },
  { label: "Analyzing cash runway", status: "pending" as const },
  { label: "Generating recommendations", status: "pending" as const },
];

export function CashGapAlertScene({
  sceneTime,
  currentAction,
}: SceneProps) {
  // Determine what to show based on timing
  const isTyping = currentAction?.id === "user-question";
  const showOptions = currentAction?.id === "show-options";
  const isSelecting = currentAction?.id === "select-option";
  const isAnalyzing = currentAction?.id === "analyzing";
  const isExecuting = currentAction?.phase === "executing";
  const isSuccess = currentAction?.phase === "success";

  // Calculate typing progress
  const typingProgress = isTyping
    ? Math.min(1, (sceneTime - 500) / 2000)
    : sceneTime > 2500
    ? 1
    : 0;
  const displayText = fullText.slice(0, Math.floor(fullText.length * typingProgress));

  // Get current step index based on action
  const getStepIndex = () => {
    switch (currentAction?.id) {
      case "step-1-scanning":
        return 0;
      case "navigate-cash-gap":
        return 0;
      case "step-2-analyzing":
        return 1;
      case "step-3-recommendations":
        return 2;
      case "chart-animate":
        return 2;
      default:
        return isSuccess ? 3 : -1;
    }
  };
  const currentStepIndex = getStepIndex();

  // Calculate current screen based on action data (not hardcoded time)
  const showCashGapView =
    currentAction?.data?.screen === "cash-gap" ||
    (currentAction?.id && [
      "navigate-cash-gap",
      "step-2-analyzing",
      "step-3-recommendations",
      "chart-animate",
      "success"
    ].includes(currentAction.id)) ||
    isSuccess;

  // Build steps with status
  const stepsWithStatus = steps.map((step, i) => ({
    ...step,
    status:
      i < currentStepIndex
        ? ("completed" as const)
        : i === currentStepIndex
        ? ("active" as const)
        : ("pending" as const),
  }));

  // Building progress - matches script: analyzing starts at 4000ms, duration 2000ms
  const ANALYZING_START = 4000;
  const ANALYZING_DURATION = 2000;
  const buildingProgress = isAnalyzing
    ? Math.min(100, ((sceneTime - ANALYZING_START) / ANALYZING_DURATION) * 100)
    : sceneTime > ANALYZING_START + ANALYZING_DURATION ? 100 : 0;

  // Chart animation progress - based on action state, not hardcoded time
  const isChartAnimating = currentAction?.id === "chart-animate";
  const chartProgress = showCashGapView
    ? (isChartAnimating || isSuccess ? 1 : Math.min(1, Math.max(0, (currentStepIndex + 1) / 3)))
    : 0;

  return (
    <div className="w-full h-full flex items-center justify-center p-8">
      {/* Browser mockup container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-3xl"
      >
        {/* Browser frame */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-glass-lg border border-white/50 overflow-hidden">
          {/* Browser header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-secondary-50/80 border-b border-secondary-200/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1.5 bg-white/80 rounded-lg text-xs text-secondary-500 border border-secondary-200/50 flex items-center gap-2">
                <svg
                  className="w-3 h-3 text-green-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {showCashGapView
                  ? "app.cashflowai.com/alerts/cash-gap"
                  : "app.cashflowai.com/dashboard"}
              </div>
            </div>
          </div>

          {/* Content area */}
          <div className="p-6 bg-gradient-to-b from-white/50 to-secondary-50/30 min-h-[400px]">
            <AnimatePresence mode="wait">
              {!showCashGapView ? (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -30 }}
                >
                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="bg-primary-50/80 rounded-xl p-4 text-center border border-primary-100">
                      <DollarSign className="w-5 h-5 text-primary-600 mx-auto mb-2" />
                      <p className="text-lg font-bold text-primary-700">$11,150</p>
                      <p className="text-xs text-primary-500">Outstanding</p>
                    </div>
                    <motion.div
                      animate={
                        isAnalyzing || currentStepIndex === 0
                          ? { scale: [1, 1.05, 1] }
                          : {}
                      }
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className={`relative rounded-xl p-4 text-center border ${
                        isAnalyzing || currentStepIndex === 0
                          ? "bg-amber-100 border-amber-400 shadow-lg"
                          : "bg-amber-50/80 border-amber-100"
                      }`}
                    >
                      {(isAnalyzing || currentStepIndex === 0) && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1, scale: [1, 1.02, 1] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute -inset-1 bg-amber-500/10 rounded-xl border-2 border-amber-400"
                        />
                      )}
                      <Clock className="w-5 h-5 text-amber-600 mx-auto mb-2 relative" />
                      <p className="text-lg font-bold text-amber-700 relative">$5,250</p>
                      <p className="text-xs text-amber-500 relative">Overdue</p>
                    </motion.div>
                    <div className="bg-green-50/80 rounded-xl p-4 text-center border border-green-100">
                      <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-2" />
                      <p className="text-lg font-bold text-green-700">85%</p>
                      <p className="text-xs text-green-500">Collection</p>
                    </div>
                  </div>

                  {/* Alert card preview */}
                  <motion.div
                    animate={
                      isAnalyzing || currentStepIndex === 0
                        ? { scale: [1, 1.02, 1] }
                        : {}
                    }
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className={`relative p-4 rounded-xl border ${
                      isAnalyzing || currentStepIndex === 0
                        ? "bg-amber-50 border-amber-300 shadow-lg"
                        : "bg-secondary-50/80 border-secondary-200"
                    }`}
                  >
                    {(isAnalyzing || currentStepIndex === 0) && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute -inset-1 bg-amber-500/10 rounded-xl border-2 border-amber-400"
                      />
                    )}
                    <div className="relative flex items-center gap-3">
                      <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-secondary-900">Cash Gap Alert</p>
                        <p className="text-sm text-amber-600">Potential shortfall in 3 weeks</p>
                      </div>
                      <ArrowRight className="w-5 h-5 text-secondary-400" />
                    </div>
                  </motion.div>
                </motion.div>
              ) : (
                <motion.div
                  key="cash-gap"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Cash gap view */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-secondary-900">Cash Gap Analysis</h3>
                      <p className="text-sm text-secondary-500">Next 30 days projection</p>
                    </div>
                    <span className="px-3 py-1.5 text-sm bg-amber-100 text-amber-700 rounded-full font-medium flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" />
                      Warning
                    </span>
                  </div>

                  {/* Cash gap alert card */}
                  <motion.div
                    animate={isExecuting ? { scale: [1, 1.01, 1] } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="relative bg-amber-50 rounded-xl p-5 border border-amber-200 mb-4"
                  >
                    <AnimatePresence>
                      {isExecuting && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{
                            opacity: 1,
                            boxShadow: [
                              "0 0 0 0 rgba(245, 158, 11, 0.4)",
                              "0 0 0 8px rgba(245, 158, 11, 0)",
                            ],
                          }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute -inset-2 bg-amber-500/10 rounded-xl border-2 border-amber-400"
                        />
                      )}
                    </AnimatePresence>

                    <div className="relative flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                        <TrendingDown className="w-6 h-6 text-amber-600" />
                      </div>
                      <div>
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-2xl font-bold text-red-600"
                        >
                          -$8,200
                        </motion.p>
                        <p className="text-sm text-amber-600">Projected shortfall in 3 weeks</p>
                      </div>
                    </div>

                    {/* Animated chart */}
                    <div className="relative h-20 flex items-end gap-1 mb-4">
                      {[40, 55, 45, 60, 50, 35, 25, 15, 10].map((baseHeight, i) => {
                        const animatedHeight = baseHeight * chartProgress;
                        const isNegative = i >= 6;
                        return (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${animatedHeight}%` }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className={`flex-1 rounded-t ${
                              isNegative ? "bg-red-400" : "bg-primary-400"
                            }`}
                          />
                        );
                      })}
                      {/* Zero line */}
                      <div className="absolute bottom-[30%] left-0 right-0 border-t-2 border-dashed border-secondary-300" />
                    </div>

                    <div className="flex items-center gap-4 text-xs text-secondary-500">
                      <span className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-primary-400 rounded" />
                        Positive balance
                      </span>
                      <span className="flex items-center gap-1">
                        <div className="w-3 h-3 bg-red-400 rounded" />
                        Projected deficit
                      </span>
                    </div>
                  </motion.div>

                  {/* Recommendations */}
                  <div className="bg-secondary-50/80 rounded-xl p-4 border border-secondary-100">
                    <p className="text-sm font-medium text-secondary-600 mb-3 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Recommended Actions
                    </p>
                    <div className="space-y-2">
                      {[
                        { action: "Follow up on Acme Corp ($5,250)", urgent: true },
                        { action: "Send reminder to TechStart ($3,800)", urgent: false },
                        { action: "Review payment terms", urgent: false },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: isSuccess ? 1 : 0.5, x: 0 }}
                          transition={{ delay: i * 0.2 }}
                          className="flex items-center gap-3 text-sm"
                        >
                          {isSuccess ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border-2 border-secondary-300" />
                          )}
                          <span
                            className={
                              item.urgent ? "text-amber-700 font-medium" : "text-secondary-600"
                            }
                          >
                            {item.action}
                          </span>
                          {item.urgent && (
                            <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-600 rounded-full">
                              Urgent
                            </span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Success message */}
                  {isSuccess && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4 p-4 bg-green-50 rounded-xl border border-green-200 flex items-center gap-3"
                    >
                      <CheckCircle className="w-6 h-6 text-green-500" />
                      <div>
                        <p className="text-sm font-medium text-green-800">Action plan created!</p>
                        <p className="text-xs text-green-600">3 follow-ups scheduled for this week</p>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Command Bar Overlay */}
        <AnimatePresence>
          {(isTyping || showOptions || isSelecting || isAnalyzing) && (
            <CommandBar
              displayText={displayText}
              isTyping={isTyping}
              showOptions={showOptions}
              selectedOption={isSelecting || isAnalyzing ? "execute" : null}
              isAnalyzing={isAnalyzing}
            />
          )}
        </AnimatePresence>

        {/* AI Overlay */}
        <AIOverlay
          isScanning={isAnalyzing}
          isBuilding={isAnalyzing}
          buildingProgress={buildingProgress}
          buildingMessage="Analyzing cash flow data"
          showSteps={isExecuting || isSuccess}
          steps={stepsWithStatus}
        />

        {/* Success Sparkles */}
        <SuccessSparkles
          isVisible={isSuccess}
          originX={350}
          originY={300}
        />
      </motion.div>
    </div>
  );
}
