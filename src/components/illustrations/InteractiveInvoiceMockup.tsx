"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Zap,
  CheckCircle2,
  Sparkles,
  Loader2,
  Send,
  CornerDownLeft,
  MessageSquare,
  FileText,
  Check,
  AlertCircle,
  Clock,
  DollarSign,
  TrendingUp,
  Bell,
  Mail,
  Calendar,
  RefreshCw,
  AlertTriangle,
  type LucideIcon,
} from "lucide-react";

// Screen type for each scenario
type ScreenType = "dashboard" | "invoice-detail" | "followup-sequence" | "cash-gap" | "settings";

// Step type with navigation info
type StepType = {
  label: string;
  icon: LucideIcon;
  screen: ScreenType;
  highlightElement?: string;
  isNavigation?: boolean;
  targetScreen?: ScreenType;
};

// URL map for each screen
const urlMap: Record<ScreenType, string> = {
  dashboard: "app.cashflowai.com/dashboard",
  "invoice-detail": "app.cashflowai.com/invoices/INV-1234",
  "followup-sequence": "app.cashflowai.com/sequences/acme-corp",
  "cash-gap": "app.cashflowai.com/alerts/cash-gap",
  settings: "app.cashflowai.com/settings",
};

// Invoice-specific commands with step-based actions
const commands: Array<{
  text: string;
  steps: StepType[];
}> = [
  {
    text: "Send follow-up to Acme Corp",
    steps: [
      {
        label: "Finding Acme Corp invoice",
        icon: Search,
        screen: "dashboard",
        isNavigation: true,
        targetScreen: "invoice-detail",
      },
      {
        label: "Analyzing payment history",
        icon: Clock,
        screen: "invoice-detail",
        highlightElement: "history",
      },
      {
        label: "Generating friendly reminder",
        icon: Mail,
        screen: "followup-sequence",
        highlightElement: "template",
      },
    ],
  },
  {
    text: "Show me cash gap alerts",
    steps: [
      {
        label: "Scanning upcoming payments",
        icon: DollarSign,
        screen: "dashboard",
        isNavigation: true,
        targetScreen: "cash-gap",
      },
      {
        label: "Analyzing cash runway",
        icon: TrendingUp,
        screen: "cash-gap",
        highlightElement: "chart",
      },
    ],
  },
  {
    text: "Escalate overdue invoice",
    steps: [
      {
        label: "Identifying overdue invoices",
        icon: AlertTriangle,
        screen: "dashboard",
        isNavigation: true,
        targetScreen: "invoice-detail",
      },
      {
        label: "Checking previous follow-ups",
        icon: RefreshCw,
        screen: "invoice-detail",
        highlightElement: "followups",
      },
      {
        label: "Escalating to phone call",
        icon: Bell,
        screen: "followup-sequence",
        highlightElement: "escalate",
      },
    ],
  },
  {
    text: "Schedule payment reminder",
    steps: [
      {
        label: "Opening invoice details",
        icon: FileText,
        screen: "dashboard",
        isNavigation: true,
        targetScreen: "invoice-detail",
      },
      {
        label: "Setting reminder date",
        icon: Calendar,
        screen: "followup-sequence",
        highlightElement: "schedule",
      },
    ],
  },
];

type DemoPhase =
  | "idle"
  | "typing"
  | "options"
  | "selecting"
  | "analyzing"
  | "building"
  | "showing-steps"
  | "executing"
  | "success";

// Animation variants for steps list
const stepVariants = {
  hidden: { opacity: 0, x: -20, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 350,
      damping: 25,
      delay: i * 0.12,
    },
  }),
};

// ============ SCREEN COMPONENTS ============

// Dashboard Screen - Invoice overview
function InvoiceDashboardScreen({
  phase,
  targetScreen,
}: {
  phase: DemoPhase;
  targetScreen?: ScreenType;
}) {
  const isShowingSteps = phase === "showing-steps";

  const invoices = [
    { client: "Acme Corp", amount: "$5,250", status: "overdue", days: "14 days late" },
    { client: "TechStart Inc", amount: "$3,800", status: "pending", days: "Due in 7 days" },
    { client: "Design Studio", amount: "$2,100", status: "paid", days: "Paid 2d ago" },
  ];

  return (
    <div className="space-y-4">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-primary-50/80 rounded-lg p-2 text-center border border-primary-100">
          <DollarSign className="w-4 h-4 text-primary-600 mx-auto mb-1" />
          <p className="text-sm font-bold text-primary-700">$11,150</p>
          <p className="text-[10px] text-primary-500">Outstanding</p>
        </div>
        <div className="bg-amber-50/80 rounded-lg p-2 text-center border border-amber-100">
          <Clock className="w-4 h-4 text-amber-600 mx-auto mb-1" />
          <p className="text-sm font-bold text-amber-700">$5,250</p>
          <p className="text-[10px] text-amber-500">Overdue</p>
        </div>
        <div className="bg-green-50/80 rounded-lg p-2 text-center border border-green-100">
          <TrendingUp className="w-4 h-4 text-green-600 mx-auto mb-1" />
          <p className="text-sm font-bold text-green-700">85%</p>
          <p className="text-[10px] text-green-500">Collection</p>
        </div>
      </div>

      {/* Invoice list */}
      <div className="space-y-2">
        {invoices.map((inv, i) => (
          <motion.div
            key={i}
            animate={isShowingSteps && i === 0 ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 1.5, repeat: Infinity }}
            className={`relative flex items-center gap-3 p-3 rounded-lg border transition-all ${
              isShowingSteps && i === 0
                ? "bg-primary-50 border-primary-300 shadow-lg"
                : inv.status === "overdue"
                ? "bg-red-50/80 border-red-200"
                : inv.status === "pending"
                ? "bg-blue-50/80 border-blue-200"
                : "bg-green-50/80 border-green-200"
            }`}
          >
            {isShowingSteps && i === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -inset-1 bg-primary-500/10 rounded-lg border-2 border-primary-400"
              />
            )}
            <div className={`relative w-8 h-8 rounded-lg flex items-center justify-center ${
              inv.status === "overdue" ? "bg-red-100" :
              inv.status === "pending" ? "bg-blue-100" : "bg-green-100"
            }`}>
              {inv.status === "overdue" && <AlertTriangle className="w-4 h-4 text-red-600" />}
              {inv.status === "pending" && <Clock className="w-4 h-4 text-blue-600" />}
              {inv.status === "paid" && <CheckCircle2 className="w-4 h-4 text-green-600" />}
            </div>
            <div className="relative flex-1">
              <p className="text-sm font-medium text-secondary-900">{inv.client}</p>
              <p className={`text-xs ${
                inv.status === "overdue" ? "text-red-600" :
                inv.status === "pending" ? "text-blue-600" : "text-green-600"
              }`}>{inv.days}</p>
            </div>
            <p className="relative text-sm font-semibold text-secondary-700">{inv.amount}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// Invoice Detail Screen
function InvoiceDetailScreen({ phase }: { phase: DemoPhase }) {
  const isExecuting = phase === "executing";
  const isSuccess = phase === "success";

  return (
    <div className="space-y-4">
      {/* Invoice header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-secondary-900">INV-1234</h3>
          <p className="text-xs text-secondary-500">Acme Corp • $5,250</p>
        </div>
        <span className="px-2 py-1 text-xs bg-red-100 text-red-700 rounded-full font-medium">
          14 days overdue
        </span>
      </div>

      {/* Timeline */}
      <div className="relative">
        <AnimatePresence>
          {isExecuting && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute -inset-2 bg-primary-500/10 rounded-xl border-2 border-primary-400 border-dashed"
            />
          )}
        </AnimatePresence>

        <div className="relative bg-secondary-50/80 rounded-lg p-3 border border-secondary-100">
          <p className="text-xs font-medium text-secondary-600 mb-2">Follow-up History</p>
          <div className="space-y-2">
            {[
              { action: "Invoice sent", date: "Dec 1", icon: Send },
              { action: "Reminder #1", date: "Dec 15", icon: Mail },
              { action: "Reminder #2", date: "Dec 22", icon: Mail },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <item.icon className="w-3 h-3 text-secondary-400" />
                <span className="text-secondary-600">{item.action}</span>
                <span className="text-secondary-400 ml-auto">{item.date}</span>
              </div>
            ))}
            {isSuccess && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-xs text-green-600"
              >
                <Check className="w-3 h-3" />
                <span className="font-medium">Escalation sent!</span>
                <span className="ml-auto">Just now</span>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="flex gap-2">
        <button className={`flex-1 px-3 py-2 text-xs font-medium rounded-lg transition-all ${
          isSuccess ? "bg-green-500 text-white" : "bg-primary-500 text-white"
        }`}>
          {isSuccess ? (
            <span className="flex items-center justify-center gap-1">
              <Check className="w-3.5 h-3.5" />
              Sent!
            </span>
          ) : (
            "Send Reminder"
          )}
        </button>
        <button className="flex-1 px-3 py-2 text-xs font-medium bg-amber-100 text-amber-700 rounded-lg">
          Escalate
        </button>
      </div>
    </div>
  );
}

// Follow-up Sequence Screen
function FollowupSequenceScreen({ phase }: { phase: DemoPhase }) {
  const isExecuting = phase === "executing";
  const isSuccess = phase === "success";

  return (
    <div className="space-y-4">
      <h3 className="text-base font-semibold text-secondary-900">Follow-up Sequence</h3>

      {/* Sequence timeline */}
      <div className="space-y-3">
        {[
          { day: "Day 1", action: "Friendly reminder", status: "sent", icon: Mail },
          { day: "Day 7", action: "Second reminder", status: "sent", icon: Mail },
          { day: "Day 14", action: "Phone call", status: "active", icon: Bell },
          { day: "Day 21", action: "Final notice", status: "pending", icon: AlertCircle },
        ].map((step, i) => (
          <motion.div
            key={i}
            animate={step.status === "active" && isExecuting ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
            className={`relative flex items-center gap-3 p-3 rounded-lg border ${
              step.status === "active"
                ? "bg-primary-50 border-primary-300"
                : step.status === "sent"
                ? "bg-green-50/50 border-green-200"
                : "bg-secondary-50/50 border-secondary-200"
            }`}
          >
            {step.status === "active" && isExecuting && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute -inset-1 bg-primary-500/10 rounded-lg border-2 border-primary-400 border-dashed"
              />
            )}
            <div className={`relative w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              step.status === "sent"
                ? "bg-green-500 text-white"
                : step.status === "active"
                ? "bg-primary-500 text-white"
                : "bg-secondary-200 text-secondary-600"
            }`}>
              {step.status === "sent" ? <Check className="w-4 h-4" /> : i + 1}
            </div>
            <div className="relative flex-1">
              <p className="text-sm font-medium text-secondary-800">{step.action}</p>
              <p className="text-xs text-secondary-500">{step.day}</p>
            </div>
            <step.icon className={`relative w-4 h-4 ${
              step.status === "sent" ? "text-green-500" :
              step.status === "active" ? "text-primary-500" : "text-secondary-400"
            }`} />
          </motion.div>
        ))}
      </div>

      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-green-50 rounded-lg border border-green-200 flex items-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5 text-green-500" />
          <div>
            <p className="text-sm font-medium text-green-800">Reminder scheduled!</p>
            <p className="text-xs text-green-600">Will be sent tomorrow at 9:00 AM</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// Cash Gap Alert Screen
function CashGapScreen({ phase }: { phase: DemoPhase }) {
  const isExecuting = phase === "executing";
  const isSuccess = phase === "success";

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-secondary-900">Cash Gap Alert</h3>
        <span className="px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-full font-medium flex items-center gap-1">
          <AlertTriangle className="w-3 h-3" />
          Warning
        </span>
      </div>

      {/* Alert card */}
      <motion.div
        animate={isExecuting ? { scale: [1, 1.01, 1] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
        className="relative"
      >
        <AnimatePresence>
          {isExecuting && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                boxShadow: ["0 0 0 0 rgba(245, 158, 11, 0.4)", "0 0 0 8px rgba(245, 158, 11, 0)"]
              }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="absolute -inset-2 bg-amber-500/10 rounded-xl border-2 border-amber-400"
            />
          )}
        </AnimatePresence>

        <div className="relative bg-amber-50 rounded-xl p-4 border border-amber-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-lg font-bold text-amber-800">-$8,200</p>
              <p className="text-xs text-amber-600">Projected shortfall in 3 weeks</p>
            </div>
          </div>

          {/* Mini chart visualization */}
          <div className="h-16 flex items-end gap-1 mb-3">
            {[40, 55, 35, 65, 45, 20, 15].map((h, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t transition-all ${
                  i >= 5 ? "bg-red-400" : "bg-amber-300"
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>

          <p className="text-xs text-amber-700">
            <strong>Recommendation:</strong> Accelerate collection on 3 overdue invoices totaling $9,050
          </p>
        </div>
      </motion.div>

      {isSuccess && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 bg-green-50 rounded-lg border border-green-200"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            <div>
              <p className="text-sm font-medium text-green-800">Action plan created!</p>
              <p className="text-xs text-green-600">3 follow-ups scheduled for this week</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ============ MAIN COMPONENT ============

export function InteractiveInvoiceMockup() {
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [commandIndex, setCommandIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [currentScreen, setCurrentScreen] = useState<ScreenType>("dashboard");
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const hasStartedRef = useRef(false);

  const currentCommand = commands[commandIndex];
  const currentStep = currentCommand.steps[activeStepIndex];
  const currentUrl = urlMap[currentScreen];

  // Cursor blink effect
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorInterval);
  }, []);

  // Main animation orchestrator
  const runDemoLoop = useCallback(() => {
    const command = commands[commandIndex];

    // Reset to initial state
    const firstStep = command.steps[0];
    const startingScreen = firstStep.screen;
    setCurrentScreen(startingScreen);
    setActiveStepIndex(0);

    // Phase 1: Typing
    setPhase("typing");
    setDisplayText("");

    const typeCharacter = (index: number) => {
      if (index <= command.text.length) {
        setDisplayText(command.text.slice(0, index));
        setTimeout(() => typeCharacter(index + 1), 70);
      } else {
        setTimeout(() => {
          setPhase("options");

          setTimeout(() => {
            setPhase("selecting");

            setTimeout(() => {
              setPhase("analyzing");

              setTimeout(() => {
                setPhase("building");

                setTimeout(() => {
                  setPhase("showing-steps");
                  setVisibleSteps(0);

                  const showSteps = (stepIndex: number) => {
                    if (stepIndex <= command.steps.length) {
                      setVisibleSteps(stepIndex);
                      setActiveStepIndex(stepIndex - 1);

                      const step = command.steps[stepIndex - 1];
                      if (step) {
                        if (step.isNavigation && step.targetScreen) {
                          setCurrentScreen(step.screen);
                          setTimeout(() => {
                            setCurrentScreen(step.targetScreen!);
                          }, 700);
                        } else {
                          setCurrentScreen(step.screen);
                        }
                      }

                      if (stepIndex < command.steps.length) {
                        const delay = step?.isNavigation ? 1400 : 700;
                        setTimeout(() => showSteps(stepIndex + 1), delay);
                      } else {
                        setTimeout(() => {
                          setPhase("executing");

                          setTimeout(() => {
                            setPhase("success");

                            setTimeout(() => {
                              setPhase("idle");
                              setCommandIndex((prev) => (prev + 1) % commands.length);
                              setVisibleSteps(0);
                              setDisplayText("");
                              setCurrentScreen("dashboard");
                              setActiveStepIndex(0);
                            }, 2500);
                          }, 2500);
                        }, 1000);
                      }
                    }
                  };
                  showSteps(1);
                }, 1000);
              }, 2000);
            }, 800);
          }, 2500);
        }, 500);
      }
    };

    typeCharacter(1);
  }, [commandIndex]);

  // Start demo loop
  useEffect(() => {
    if (phase === "idle" && hasStartedRef.current) {
      const startDelay = setTimeout(() => {
        runDemoLoop();
      }, 800);
      return () => clearTimeout(startDelay);
    }
  }, [phase, runDemoLoop]);

  // Initial start
  useEffect(() => {
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    const initialDelay = setTimeout(() => {
      runDemoLoop();
    }, 1000);
    return () => clearTimeout(initialDelay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="relative w-full max-w-[95vw] sm:max-w-lg mx-auto px-1 sm:px-0">
      {/* Main mockup container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative"
      >
        {/* App window frame */}
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-glass-lg border border-white/50 overflow-hidden">
          {/* Window header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-secondary-50/80 border-b border-secondary-200/50">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57] shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E] shadow-inner" />
              <div className="w-3 h-3 rounded-full bg-[#28C840] shadow-inner" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="px-4 py-1.5 bg-white/80 backdrop-blur rounded-lg text-xs text-secondary-500 border border-secondary-200/50 flex items-center gap-2">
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
                <span className="hidden sm:inline">{currentUrl}</span>
                <span className="sm:hidden">cashflowai.com</span>
              </div>
            </div>
          </div>

          {/* App content */}
          <div className="p-3 sm:p-5 bg-gradient-to-b from-white/50 to-secondary-50/30 h-[280px] sm:h-[340px] overflow-hidden">
            {/* Dynamic screen content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, x: 30, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -30, scale: 0.98 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 30,
                  mass: 0.8,
                }}
              >
                {currentScreen === "dashboard" && (
                  <InvoiceDashboardScreen
                    phase={phase}
                    targetScreen={currentStep?.targetScreen}
                  />
                )}
                {currentScreen === "invoice-detail" && <InvoiceDetailScreen phase={phase} />}
                {currentScreen === "followup-sequence" && <FollowupSequenceScreen phase={phase} />}
                {currentScreen === "cash-gap" && <CashGapScreen phase={phase} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Scanning overlay for analyzing phase */}
        <AnimatePresence>
          {phase === "analyzing" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 pointer-events-none rounded-2xl overflow-hidden"
            >
              <motion.div
                animate={{ y: [0, 340, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-primary-500 to-transparent"
                style={{ top: 60 }}
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.05 }}
                className="absolute inset-0 bg-primary-500"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Building phase overlay */}
        <AnimatePresence>
          {phase === "building" && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute bottom-6 left-4 right-4 sm:left-6 sm:right-6 z-30"
            >
              <div className="bg-secondary-900/95 backdrop-blur-sm rounded-xl p-4 shadow-xl border border-secondary-700">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-primary-400 border-t-transparent rounded-full"
                  />
                  <span className="text-white text-sm font-medium">
                    Preparing follow-up
                  </span>
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-primary-400 text-sm"
                  >
                    •••
                  </motion.span>
                </div>
                {/* Progress bar with spring physics */}
                <div className="mt-3 h-1 bg-secondary-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: 1.2,
                      ease: [0.34, 1.56, 0.64, 1],
                    }}
                    className="h-full bg-gradient-to-r from-primary-500 to-primary-400 rounded-full"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Success sparkles */}
        <AnimatePresence>
          {phase === "success" && (
            <>
              {[...Array(8)].map((_, i) => {
                const getSparkleOrigin = () => {
                  switch (currentScreen) {
                    case "invoice-detail":
                      return { x: 200, y: 280 };
                    case "followup-sequence":
                      return { x: 200, y: 200 };
                    case "cash-gap":
                      return { x: 200, y: 180 };
                    default:
                      return { x: 200, y: 200 };
                  }
                };
                const origin = getSparkleOrigin();
                const angle = (i / 8) * Math.PI * 2;
                const distance = 40 + Math.random() * 60;

                return (
                  <motion.div
                    key={i}
                    initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1.2, 0],
                      opacity: [0, 1, 0],
                      x: [0, Math.cos(angle) * distance],
                      y: [0, Math.sin(angle) * distance],
                    }}
                    transition={{
                      delay: i * 0.07,
                      duration: 0.8,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="absolute z-50 pointer-events-none"
                    style={{ left: origin.x, top: origin.y }}
                  >
                    <Sparkles
                      className={`${i % 2 === 0 ? "w-4 h-4" : "w-3 h-3"} text-yellow-400`}
                    />
                  </motion.div>
                );
              })}
            </>
          )}
        </AnimatePresence>

        {/* Command bar overlay */}
        <AnimatePresence>
          {["typing", "options", "selecting", "analyzing", "building"].includes(phase) && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 25,
                mass: 0.5,
              }}
              className="absolute top-12 sm:top-14 left-2 right-2 sm:left-4 sm:right-4 z-10"
            >
              <div className="glass-card-strong rounded-xl shadow-2xl overflow-hidden">
                <div className="flex items-center gap-3 px-4 py-3 border-b border-secondary-100/50 bg-white/50">
                  <Search className="w-4 h-4 text-secondary-400" />
                  <div className="flex-1 flex items-center">
                    <span className="text-sm text-secondary-900">{displayText}</span>
                    {phase === "typing" && (
                      <motion.span
                        animate={{ opacity: showCursor ? 1 : 0 }}
                        className="w-0.5 h-4 bg-secondary-400 ml-0.5"
                      />
                    )}
                  </div>
                  <kbd className="px-2 py-1 text-[10px] bg-secondary-100/80 rounded-md text-secondary-500 font-medium border border-secondary-200/50 flex items-center gap-1">
                    <CornerDownLeft className="w-2.5 h-2.5" />
                  </kbd>
                </div>

                {/* Options UI */}
                <AnimatePresence>
                  {phase === "options" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="p-2 bg-white/30 space-y-2"
                    >
                      <motion.div
                        initial={{ opacity: 0, x: -20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                          delay: 0.05,
                        }}
                        className="flex items-center gap-3 px-3 py-2.5 bg-primary-50/80 rounded-lg border border-primary-200/50 cursor-pointer hover:bg-primary-100/80"
                      >
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-secondary-900">
                            Execute action
                          </div>
                          <div className="text-xs text-secondary-500">
                            AI will handle this automatically
                          </div>
                        </div>
                        <motion.div
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="text-xs text-primary-600 font-semibold"
                        >
                          <svg
                            className="w-3 h-3"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </motion.div>
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, x: -20, scale: 0.95 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                          delay: 0.12,
                        }}
                        className="flex items-center gap-3 px-3 py-2.5 bg-secondary-50/50 rounded-lg border border-secondary-200/30"
                      >
                        <div className="w-9 h-9 rounded-lg bg-secondary-200 flex items-center justify-center">
                          <MessageSquare className="w-4 h-4 text-secondary-600" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-secondary-700">
                            Show me first
                          </div>
                          <div className="text-xs text-secondary-500">Preview before sending</div>
                        </div>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Selecting animation */}
                <AnimatePresence>
                  {phase === "selecting" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="p-2 bg-white/30"
                    >
                      <motion.div
                        initial={{ scale: 1 }}
                        animate={{
                          scale: [1, 0.98, 1.01, 1],
                        }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 border-primary-500 bg-primary-50"
                      >
                        <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
                          <Zap className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-medium text-primary-700">
                            Execute action
                          </div>
                          <div className="text-xs text-primary-500">
                            Processing your request...
                          </div>
                        </div>
                        <Loader2 className="w-4 h-4 animate-spin text-primary-500" />
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* AI hint during typing */}
                {phase === "typing" && displayText.length > 5 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-2 bg-white/30"
                  >
                    <div className="flex items-center gap-3 px-3 py-2.5 bg-primary-50/80 rounded-lg border border-primary-200/50">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-md">
                        <Zap className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-secondary-900">
                          Execute action
                        </div>
                        <div className="text-xs text-secondary-500">
                          AI assistant ready
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Floating steps bubble */}
      <div className="mt-3 sm:mt-4 h-[140px] sm:h-[180px]">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{
            opacity: ["showing-steps", "executing", "success"].includes(phase) ? 1 : 0,
            scale: ["showing-steps", "executing", "success"].includes(phase) ? 1 : 0.97,
          }}
          transition={{
            type: "spring",
            stiffness: 300,
            damping: 25,
            mass: 0.8,
          }}
          className={
            !["showing-steps", "executing", "success"].includes(phase)
              ? "pointer-events-none"
              : ""
          }
        >
          <div className="glass-card-strong rounded-xl p-4 shadow-lg border border-white/50">
            <div className="flex items-center gap-2 mb-3 text-xs text-secondary-500">
              <Sparkles className="w-3 h-3 text-primary-500" />
              <span>Executing {currentCommand.steps.length} steps</span>
            </div>
            <div className="space-y-2">
              {currentCommand.steps.map((step, i) => {
                const StepIcon = step.icon;
                const isVisible = i < visibleSteps || phase === "executing" || phase === "success";
                const isCompleted =
                  phase === "success" ||
                  (phase === "executing" && i < currentCommand.steps.length - 1);
                const isActive = phase === "executing" && i === currentCommand.steps.length - 1;

                return (
                  <motion.div
                    key={i}
                    custom={i}
                    initial="hidden"
                    animate={isVisible ? "visible" : "hidden"}
                    variants={stepVariants}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg ${
                      isActive
                        ? "bg-primary-50/80 border border-primary-200"
                        : isCompleted
                        ? "bg-green-50/50"
                        : "bg-secondary-50/50"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        isCompleted
                          ? "bg-green-500 text-white"
                          : isActive
                          ? "bg-primary-500 text-white"
                          : "bg-secondary-200 text-secondary-600"
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : i + 1}
                    </div>
                    <StepIcon
                      className={`w-4 h-4 ${
                        isCompleted
                          ? "text-green-500"
                          : isActive
                          ? "text-primary-500"
                          : "text-secondary-400"
                      }`}
                    />
                    <span
                      className={`text-sm ${
                        isCompleted
                          ? "text-green-700 line-through"
                          : isActive
                          ? "text-primary-700 font-medium"
                          : "text-secondary-600"
                      }`}
                    >
                      {step.label}
                    </span>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{
                        opacity: isActive ? 1 : 0,
                        scale: isActive ? [1, 1.3, 1] : 0.5,
                      }}
                      transition={{
                        opacity: { duration: 0.2 },
                        scale: { duration: 1.2, repeat: Infinity, ease: "easeInOut" },
                      }}
                      className="ml-auto"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary-500" />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
