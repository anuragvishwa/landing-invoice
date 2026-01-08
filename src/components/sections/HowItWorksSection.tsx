"use client";

import { motion } from "framer-motion";
import {
  Link,
  Zap,
  CheckSquare,
  Rocket,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const steps = [
  {
    number: "01",
    icon: Link,
    title: "Connect QuickBooks",
    description:
      "Secure, read-only connection to pull open invoices, due dates, and payment status.",
    time: "2 minutes",
    color: "primary",
  },
  {
    number: "02",
    icon: Zap,
    title: "We Generate Your System",
    description:
      "Choose your tone (friendly to firm), timing, and channels. We set up your follow-up sequences.",
    time: "Instant",
    color: "amber",
  },
  {
    number: "03",
    icon: CheckSquare,
    title: "Approve Templates Once",
    description:
      "Review and customize reminder messages, escalation paths, and payment link formats.",
    time: "10 minutes",
    color: "blue",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Autopilot Runs",
    description:
      "Sit back while we handle follow-ups. Get daily queues, weekly snapshots, and cash-gap alerts.",
    time: "Ongoing",
    color: "green",
  },
];

const colorClasses = {
  primary: {
    bg: "bg-primary-100",
    icon: "text-primary-600",
    border: "border-primary-200",
    line: "bg-primary-400",
  },
  amber: {
    bg: "bg-amber-100",
    icon: "text-amber-600",
    border: "border-amber-200",
    line: "bg-amber-400",
  },
  blue: {
    bg: "bg-blue-100",
    icon: "text-blue-600",
    border: "border-blue-200",
    line: "bg-blue-400",
  },
  green: {
    bg: "bg-green-100",
    icon: "text-green-600",
    border: "border-green-200",
    line: "bg-green-400",
  },
};

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="section-padding bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      <Container className="relative z-10">
        <SectionHeading
          badge="How It Works"
          title="Up and Running in Under 15 Minutes"
          description="Four simple steps to automated collections and cash visibility."
        />

        <div className="relative">
          {/* Connection line (desktop) */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-secondary-200">
            <motion.div
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-primary-400 via-amber-400 via-blue-400 to-green-400"
            />
          </div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {steps.map((step, index) => {
              const Icon = step.icon;
              const colors = colorClasses[step.color as keyof typeof colorClasses];

              return (
                <motion.div
                  key={step.number}
                  variants={fadeInUp}
                  className="relative"
                >
                  {/* Step card */}
                  <div className="bg-white rounded-2xl border border-secondary-200 p-6 h-full hover:shadow-card-hover transition-shadow">
                    {/* Number badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center`}
                      >
                        <Icon className={`w-6 h-6 ${colors.icon}`} />
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {step.time}
                      </Badge>
                    </div>

                    {/* Step number */}
                    <div className="text-4xl font-bold text-secondary-200 mb-2">
                      {step.number}
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-secondary-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow (not on last item) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-4 top-20 z-10">
                      <div className="w-8 h-8 rounded-full bg-white border border-secondary-200 flex items-center justify-center shadow-soft">
                        <ArrowRight className="w-4 h-4 text-secondary-400" />
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
