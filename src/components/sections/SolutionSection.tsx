"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Clock,
  Bell,
  TrendingUp,
  CheckCircle,
  Pause,
  Link,
  Shield,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";

const collectionsFeatures = [
  { icon: Mail, text: "Smart, polite reminder sequences" },
  { icon: Clock, text: "Escalation paths that match your tone" },
  { icon: Link, text: "Pay links + invoice context included" },
  { icon: Pause, text: "Auto-pause follow-ups when paid" },
];

const cashGapFeatures = [
  { icon: TrendingUp, text: "Simple 4-8 week cash outlook" },
  { icon: Bell, text: "At-risk invoices flagged early" },
  { icon: Shield, text: "Early warning alerts to act sooner" },
  { icon: CheckCircle, text: "Action suggestions prioritized" },
];

export function SolutionSection() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-radial from-primary-100 to-transparent rounded-full opacity-50 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-radial from-amber-100 to-transparent rounded-full opacity-40 blur-3xl" />

      <Container className="relative z-10">
        <SectionHeading
          badge="The Solution"
          title="Collections Autopilot + Cash-Gap Alerts"
          description="Connect your accounting system and get two outcomes immediately. Get paid faster and know your cash gap before it happens."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Collections Autopilot */}
          <motion.div
            variants={fadeInLeft}
            className="relative group"
          >
            <div className="bg-gradient-to-br from-primary-50 to-primary-100/50 rounded-3xl p-8 border border-primary-200/50 h-full">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center shadow-glow">
                  <Mail className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-900">
                    Collections Autopilot
                  </h3>
                  <p className="text-primary-600 font-medium">
                    Get paid faster without being pushy
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-secondary-600 mb-6 leading-relaxed">
                Professional follow-ups that don&apos;t sound robotic. Turn overdue
                invoices into a clean, polite follow-up system.
              </p>

              {/* Features */}
              <ul className="space-y-4">
                {collectionsFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary-500/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-primary-600" />
                      </div>
                      <span className="text-secondary-700">{feature.text}</span>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Visual mockup */}
              <div className="mt-8 bg-white rounded-xl p-4 shadow-soft border border-primary-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-secondary-900">
                      Reminder Sent
                    </div>
                    <div className="text-xs text-secondary-500">
                      Invoice #1234 - Acme Corp
                    </div>
                  </div>
                  <div className="ml-auto text-xs text-primary-600 bg-primary-50 px-2 py-1 rounded-full">
                    Day 7
                  </div>
                </div>
                <div className="text-sm text-secondary-600 bg-secondary-50 rounded-lg p-3">
                  &quot;Hi John, just a friendly reminder that invoice #1234 for
                  $5,250 is now 7 days past due...&quot;
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cash-Gap Early Warning */}
          <motion.div
            variants={fadeInRight}
            className="relative group"
          >
            <div className="bg-gradient-to-br from-amber-50 to-amber-100/50 rounded-3xl p-8 border border-amber-200/50 h-full">
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center shadow-glow-amber">
                  <Bell className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary-900">
                    Cash-Gap Early Warning
                  </h3>
                  <p className="text-amber-600 font-medium">
                    Know trouble 4-8 weeks ahead
                  </p>
                </div>
              </div>

              {/* Description */}
              <p className="text-secondary-600 mb-6 leading-relaxed">
                A simple cash outlook that shows at-risk invoices and suggests
                actions before problems become emergencies.
              </p>

              {/* Features */}
              <ul className="space-y-4">
                {cashGapFeatures.map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * index }}
                      className="flex items-center gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-amber-600" />
                      </div>
                      <span className="text-secondary-700">{feature.text}</span>
                    </motion.li>
                  );
                })}
              </ul>

              {/* Visual mockup */}
              <div className="mt-8 bg-white rounded-xl p-4 shadow-soft border border-amber-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-secondary-900">
                    Cash Gap Alert
                  </span>
                  <span className="text-xs text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                    Action Required
                  </span>
                </div>
                <div className="bg-amber-50 rounded-lg p-3 mb-3">
                  <div className="text-sm font-medium text-amber-800">
                    Projected shortfall: $8,200
                  </div>
                  <div className="text-xs text-amber-600">In 3 weeks</div>
                </div>
                <div className="text-xs text-secondary-600">
                  <strong>At-risk:</strong> INV-1234 ($5,250), INV-1238 ($2,950)
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
