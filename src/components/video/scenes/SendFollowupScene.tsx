"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Receipt,
  AlertTriangle,
  CheckCircle,
  Clock,
  DollarSign,
  TrendingUp,
  Send,
  Mail,
  Check,
} from "lucide-react";
import { SceneProps } from "@/lib/video";
import { CommandBar, AIOverlay, SuccessSparkles } from "../shared";

const fullText = "Send follow-up to Acme Corp";

const steps = [
  { label: "Finding Acme Corp invoice", status: "pending" as const },
  { label: "Analyzing payment history", status: "pending" as const },
  { label: "Generating friendly reminder", status: "pending" as const },
];

export function SendFollowupScene({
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
    if (currentAction?.id === "step-1-finding") return 0;
    if (currentAction?.id === "navigate-detail") return 0;
    if (currentAction?.id === "step-2-analyzing") return 1;
    if (currentAction?.id === "step-3-generating") return 2;
    if (currentAction?.id === "progress-fill") return 2;
    if (isSuccess) return 3;
    return -1;
  };
  const currentStepIndex = getStepIndex();

  // Calculate current screen based on action data (not hardcoded time)
  const showInvoiceDetail =
    currentAction?.data?.screen === "invoice-detail" ||
    (currentAction?.id && [
      "navigate-detail",
      "step-2-analyzing",
      "step-3-generating",
      "progress-fill",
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

  // Building progress
  const buildingProgress = isAnalyzing
    ? Math.min(100, ((sceneTime - 4500) / 2000) * 100)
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
                app.cashflowai.com/dashboard
              </div>
            </div>
          </div>

          {/* Content area */}
          <div className="p-6 bg-gradient-to-b from-white/50 to-secondary-50/30 min-h-[400px]">
            <AnimatePresence mode="wait">
              {!showInvoiceDetail ? (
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
                    <div className="bg-amber-50/80 rounded-xl p-4 text-center border border-amber-100">
                      <Clock className="w-5 h-5 text-amber-600 mx-auto mb-2" />
                      <p className="text-lg font-bold text-amber-700">$5,250</p>
                      <p className="text-xs text-amber-500">Overdue</p>
                    </div>
                    <div className="bg-green-50/80 rounded-xl p-4 text-center border border-green-100">
                      <TrendingUp className="w-5 h-5 text-green-600 mx-auto mb-2" />
                      <p className="text-lg font-bold text-green-700">85%</p>
                      <p className="text-xs text-green-500">Collection</p>
                    </div>
                  </div>

                  {/* Invoice list */}
                  <div className="space-y-3">
                    {[
                      { client: "Acme Corp", amount: "$5,250", status: "overdue", days: "14 days late", highlighted: true },
                      { client: "TechStart Inc", amount: "$3,800", status: "pending", days: "Due in 7 days", highlighted: false },
                      { client: "Design Studio", amount: "$2,100", status: "paid", days: "Paid 2d ago", highlighted: false },
                    ].map((inv, i) => (
                      <motion.div
                        key={i}
                        animate={
                          inv.highlighted && (isAnalyzing || currentStepIndex === 0)
                            ? { scale: [1, 1.02, 1] }
                            : {}
                        }
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className={`relative flex items-center justify-between p-4 rounded-xl border ${
                          inv.highlighted && (isAnalyzing || currentStepIndex === 0)
                            ? "bg-primary-50 border-primary-300 shadow-lg"
                            : inv.status === "overdue"
                            ? "bg-red-50/80 border-red-200"
                            : inv.status === "pending"
                            ? "bg-blue-50/80 border-blue-200"
                            : "bg-green-50/80 border-green-200"
                        }`}
                      >
                        {inv.highlighted && (isAnalyzing || currentStepIndex === 0) && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, scale: [1, 1.02, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="absolute -inset-1 bg-primary-500/10 rounded-xl border-2 border-primary-400"
                          />
                        )}
                        <div className="relative flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              inv.status === "overdue"
                                ? "bg-red-100"
                                : inv.status === "pending"
                                ? "bg-blue-100"
                                : "bg-green-100"
                            }`}
                          >
                            {inv.status === "overdue" && (
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                            )}
                            {inv.status === "pending" && (
                              <Clock className="w-5 h-5 text-blue-600" />
                            )}
                            {inv.status === "paid" && (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            )}
                          </div>
                          <div>
                            <p className="font-medium text-secondary-900">{inv.client}</p>
                            <p
                              className={`text-sm ${
                                inv.status === "overdue"
                                  ? "text-red-600"
                                  : inv.status === "pending"
                                  ? "text-blue-600"
                                  : "text-green-600"
                              }`}
                            >
                              {inv.days}
                            </p>
                          </div>
                        </div>
                        <p className="relative font-semibold text-secondary-700">{inv.amount}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="invoice-detail"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Invoice detail view */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-xl font-semibold text-secondary-900">INV-1234</h3>
                      <p className="text-sm text-secondary-500">Acme Corp • $5,250</p>
                    </div>
                    <span className="px-3 py-1.5 text-sm bg-red-100 text-red-700 rounded-full font-medium">
                      14 days overdue
                    </span>
                  </div>

                  {/* Follow-up history */}
                  <div className="bg-secondary-50/80 rounded-xl p-4 border border-secondary-100 mb-6">
                    <p className="text-sm font-medium text-secondary-600 mb-3">Follow-up History</p>
                    <div className="space-y-3">
                      {[
                        { action: "Invoice sent", date: "Dec 1", icon: Send },
                        { action: "Reminder #1", date: "Dec 15", icon: Mail },
                        { action: "Reminder #2", date: "Dec 22", icon: Mail },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm">
                          <item.icon className="w-4 h-4 text-secondary-400" />
                          <span className="text-secondary-600">{item.action}</span>
                          <span className="text-secondary-400 ml-auto">{item.date}</span>
                        </div>
                      ))}
                      {isSuccess && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-3 text-sm text-green-600"
                        >
                          <Check className="w-4 h-4" />
                          <span className="font-medium">Reminder sent!</span>
                          <span className="ml-auto">Just now</span>
                        </motion.div>
                      )}
                    </div>
                  </div>

                  {/* Action button */}
                  <motion.button
                    animate={isSuccess ? {} : { scale: [1, 1.02, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-full py-3 rounded-xl font-medium transition-all ${
                      isSuccess
                        ? "bg-green-500 text-white"
                        : "bg-primary-500 text-white"
                    }`}
                  >
                    {isSuccess ? (
                      <span className="flex items-center justify-center gap-2">
                        <Check className="w-5 h-5" />
                        Reminder Sent!
                      </span>
                    ) : (
                      "Send Follow-up Reminder"
                    )}
                  </motion.button>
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
          buildingMessage="Analyzing invoice data"
          showSteps={isExecuting || isSuccess}
          steps={stepsWithStatus}
        />

        {/* Success Sparkles */}
        <SuccessSparkles
          isVisible={isSuccess}
          originX={350}
          originY={350}
        />
      </motion.div>
    </div>
  );
}
