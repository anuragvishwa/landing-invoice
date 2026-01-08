"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail,
  Clock,
  Link2,
  Pause,
  TrendingUp,
  AlertCircle,
  Lightbulb,
  FileText,
  Send,
  Bell,
  Zap,
  BarChart3,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

type TabType = "collections" | "cashgap";

interface Feature {
  icon: any;
  title: string;
  description: string;
  size: "large" | "small";
  highlight?: string;
}

const collectionsFeatures: Feature[] = [
  {
    icon: Mail,
    title: "Smart Reminder Sequences",
    description: "Automated follow-ups that sound human. Customizable timing based on invoice age and client history.",
    size: "large",
    highlight: "Recover 30% faster",
  },
  {
    icon: TrendingUp,
    title: "Escalation Paths",
    description: "Friendly → Firm → Final notice. You control the timeline.",
    size: "small",
  },
  {
    icon: Link2,
    title: "One-Click Payments",
    description: "Payment links in every reminder. Remove friction.",
    size: "small",
  },
  {
    icon: Pause,
    title: "Auto-Pause on Payment",
    description: "Stops follow-ups instantly when paid.",
    size: "small",
  },
  {
    icon: Send,
    title: "Custom Domain",
    description: "Send from your own email domain.",
    size: "small",
  },
];

const cashGapFeatures: Feature[] = [
  {
    icon: BarChart3,
    title: "4-8 Week Cash Outlook",
    description: "Rolling cash position forecast. See exactly when shortfalls might hit, so you can act before they become emergencies.",
    size: "large",
    highlight: "See problems 6 weeks early",
  },
  {
    icon: AlertCircle,
    title: "At-Risk Invoice Flagging",
    description: "AI identifies invoices likely to be late.",
    size: "small",
  },
  {
    icon: Lightbulb,
    title: "Suggested Actions",
    description: "Prioritized recommendations for each gap.",
    size: "small",
  },
  {
    icon: FileText,
    title: "Weekly CFO Digest",
    description: "Cash snapshot delivered to your inbox.",
    size: "small",
  },
  {
    icon: Bell,
    title: "Real-Time Alerts",
    description: "Slack, email, or SMS when risk spikes.",
    size: "small",
  },
];

const tabContent = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" }
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: "easeOut"
    }
  })
};

function FeatureCard({ feature, index, variant }: {
  feature: Feature;
  index: number;
  variant: "primary" | "amber";
}) {
  const Icon = feature.icon;
  const isLarge = feature.size === "large";

  const colorClasses = variant === "primary"
    ? {
        iconBg: "bg-primary-100",
        iconColor: "text-primary-600",
        highlight: "bg-primary-500",
        border: "hover:border-primary-300",
        glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
      }
    : {
        iconBg: "bg-amber-100",
        iconColor: "text-amber-600",
        highlight: "bg-amber-500",
        border: "hover:border-amber-300",
        glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]"
      };

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className={cn(
        "group",
        isLarge && "md:col-span-2"
      )}
    >
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className={cn(
          "h-full bg-white rounded-2xl border border-secondary-200 overflow-hidden transition-all duration-300",
          colorClasses.border,
          colorClasses.glow,
          isLarge ? "p-8" : "p-6"
        )}
      >
        <div className={cn(
          "flex",
          isLarge ? "flex-col md:flex-row md:items-start gap-6" : "flex-col gap-4"
        )}>
          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            className={cn(
              "rounded-xl flex items-center justify-center shrink-0",
              colorClasses.iconBg,
              isLarge ? "w-14 h-14" : "w-11 h-11"
            )}
          >
            <Icon className={cn(
              colorClasses.iconColor,
              isLarge ? "w-7 h-7" : "w-5 h-5"
            )} />
          </motion.div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h4 className={cn(
                "font-semibold text-secondary-900",
                isLarge ? "text-xl" : "text-base"
              )}>
                {feature.title}
              </h4>
              {feature.highlight && (
                <span className={cn(
                  "text-xs font-medium text-white px-2.5 py-1 rounded-full shrink-0",
                  colorClasses.highlight
                )}>
                  {feature.highlight}
                </span>
              )}
            </div>
            <p className={cn(
              "text-secondary-600",
              isLarge ? "text-base leading-relaxed" : "text-sm"
            )}>
              {feature.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState<TabType>("collections");

  const tabs = [
    { id: "collections" as const, label: "Collections Autopilot", icon: Mail },
    { id: "cashgap" as const, label: "Cash-Gap Warning", icon: BarChart3 },
  ];

  const features = activeTab === "collections" ? collectionsFeatures : cashGapFeatures;
  const variant = activeTab === "collections" ? "primary" : "amber";

  return (
    <section id="features" className="section-padding bg-secondary-50/50 relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-secondary-50/30 to-white" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Core Features"
          title="Everything You Need to Get Paid Faster"
          description="Two powerful tools working together to protect your cash flow."
        />

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <div className="inline-flex bg-white rounded-2xl p-1.5 shadow-soft border border-secondary-200">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "relative flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300",
                    isActive
                      ? "text-white"
                      : "text-secondary-600 hover:text-secondary-900"
                  )}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className={cn(
                        "absolute inset-0 rounded-xl",
                        tab.id === "collections" ? "bg-primary-500" : "bg-amber-500"
                      )}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className={cn("w-4 h-4 relative z-10")} />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Bento Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={tabContent}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                feature={feature}
                index={index}
                variant={variant}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-sm text-secondary-500">
            <Zap className="w-4 h-4 inline mr-1.5 text-primary-500" />
            All features included in every plan
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
