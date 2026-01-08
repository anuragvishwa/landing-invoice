"use client";

import { motion } from "framer-motion";
import { CheckCircle, Star, Zap, Crown, Sparkles, ArrowRight, Info } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Primary tier - prominently displayed
const primaryTier = {
  name: "Growth",
  price: "$399",
  period: "/mo",
  description: "Best for agencies, IT services, recruiting (11–50 employees)",
  icon: Star,
  features: [
    "QBO connection (read-only)",
    "Email follow-up sequences + escalation",
    "At-risk invoice list with AI scoring",
    "4–8 week cash-gap early warnings",
    "Weekly summary + Slack/email alerts",
    "Up to 200 invoices chased/month",
  ],
  cta: "Start 14-Day Trial",
};

// Setup fee - displayed as callout
const setupFee = {
  price: "$499",
  description: "One-time setup",
  waiveText: "Waived on annual plans",
  includes: [
    "Templates & cadence configuration",
    "Sender/domain setup",
    "First collections + cash risk baseline report",
    "Safe rollout on first 20–30 invoices",
  ],
};

// Secondary tiers - smaller cards below
const secondaryTiers = [
  {
    name: "Starter",
    price: "$249",
    period: "/mo",
    description: "For smaller shops",
    icon: Zap,
    features: [
      "Same core features",
      "Up to 50 invoices/month",
      "1 user, 3 templates",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$699",
    period: "/mo",
    description: "Teams / higher AR volume",
    icon: Crown,
    features: [
      "Everything in Growth",
      "Team queue + assignments",
      "Multiple playbooks",
      "500+ invoices/month",
    ],
    cta: "Contact Sales",
  },
];

// Sprint pilot - conversion driver
const sprintPilot = {
  name: "14-Day Get-Paid-Faster Sprint",
  price: "$499",
  period: "one-time",
  rollsInto: "$399/mo Growth plan",
  description: "The fastest way to turn interest into paid proof",
  features: [
    "Connect QBO in minutes",
    "Launch sequences immediately",
    "See 'paid invoices moved' snapshot",
    "Cash-gap risk reduced report",
  ],
  cta: "Start Sprint Now",
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

export function PricingSection() {
  const PrimaryIcon = primaryTier.icon;

  return (
    <section id="pricing" className="section-padding bg-gradient-to-b from-white to-secondary-50/30 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-100/30 to-transparent rounded-full blur-3xl" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Pricing"
          title="Simple, Transparent Pricing"
          description="One plan. Real results. Cancel anytime."
        />

        {/* Primary Tier - Large centered card */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-10"
        >
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="relative"
          >
            {/* Recommended badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-4 left-1/2 -translate-x-1/2 z-10"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Badge className="bg-primary-500 text-white border-0 shadow-lg px-4 py-1.5 text-sm">
                  Recommended
                </Badge>
              </motion.div>
            </motion.div>

            <div className="rounded-2xl border border-primary-300 bg-gradient-to-b from-primary-50 to-white p-8 lg:p-10 shadow-[0_0_40px_rgba(59,130,246,0.15)]">
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="w-16 h-16 rounded-2xl bg-primary-100 mx-auto mb-4 flex items-center justify-center"
                >
                  <PrimaryIcon className="w-8 h-8 text-primary-600" />
                </motion.div>
                <h3 className="text-2xl font-bold text-secondary-900">
                  {primaryTier.name}
                </h3>
                <p className="text-secondary-600 mt-1">
                  {primaryTier.description}
                </p>
              </div>

              {/* Price */}
              <div className="text-center mb-8">
                <span className="text-5xl font-bold text-primary-600">
                  {primaryTier.price}
                </span>
                <span className="text-secondary-500 text-lg">{primaryTier.period}</span>
              </div>

              {/* Features - 2 columns on larger screens */}
              <div className="grid sm:grid-cols-2 gap-3 mb-8">
                {primaryTier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-secondary-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Setup Fee Callout */}
              <div className="bg-secondary-50 rounded-xl p-4 mb-8 border border-secondary-200">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-secondary-500 shrink-0 mt-0.5" />
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-secondary-900">
                        + {setupFee.price} {setupFee.description}
                      </span>
                      <Badge variant="success" className="text-xs">
                        {setupFee.waiveText}
                      </Badge>
                    </div>
                    <p className="text-sm text-secondary-600 mt-1">
                      Templates, domain setup, baseline report, safe rollout
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Button variant="glow" size="lg" className="w-full" asChild>
                <a href="https://cal.com/anuragvishwa/invoice-15" target="_blank" rel="noopener noreferrer">
                  {primaryTier.cta}
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>

        {/* Secondary Tiers - Smaller side-by-side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-10"
        >
          {secondaryTiers.map((tier, index) => {
            const Icon = tier.icon;
            return (
              <motion.div
                key={tier.name}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-secondary-200 bg-white p-6 hover:border-secondary-300 hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-secondary-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-secondary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-secondary-900">{tier.name}</h4>
                    <p className="text-xs text-secondary-500">{tier.description}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-2xl font-bold text-secondary-900">{tier.price}</span>
                  <span className="text-secondary-500">{tier.period}</span>
                </div>

                <ul className="space-y-2 mb-5">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-secondary-600">
                      <CheckCircle className="w-4 h-4 text-secondary-400 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button variant="outline" size="sm" className="w-full" asChild>
                  <a href="https://cal.com/anuragvishwa/invoice-15" target="_blank" rel="noopener noreferrer">
                    {tier.cta}
                  </a>
                </Button>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Sprint Pilot - Dark themed conversion driver */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-gradient-to-r from-secondary-900 to-secondary-800 rounded-2xl p-6 lg:p-8 border border-secondary-700"
          >
            <div className="grid lg:grid-cols-3 gap-8 items-center">
              <div className="lg:col-span-2">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(251, 191, 36, 0)",
                        "0 0 20px 5px rgba(251, 191, 36, 0.3)",
                        "0 0 0 0 rgba(251, 191, 36, 0)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 rounded-xl bg-amber-400/20 flex items-center justify-center"
                  >
                    <Sparkles className="w-6 h-6 text-amber-400" />
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {sprintPilot.name}
                    </h3>
                    <p className="text-secondary-400 text-sm">
                      {sprintPilot.description}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {sprintPilot.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span className="text-sm text-secondary-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-secondary-500 mt-4">
                  Rolls into {sprintPilot.rollsInto} if you continue
                </p>
              </div>

              <div className="text-center lg:text-right">
                <div className="mb-4">
                  <span className="text-3xl font-bold text-white">
                    {sprintPilot.price}
                  </span>
                  <span className="text-secondary-400 ml-2">
                    {sprintPilot.period}
                  </span>
                </div>
                <Button variant="amber" size="lg" asChild>
                  <a href="https://cal.com/anuragvishwa/invoice-15" target="_blank" rel="noopener noreferrer">
                    {sprintPilot.cta}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Add-ons note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <p className="text-sm text-secondary-500">
            Add-ons available: <span className="text-secondary-600">SMS (usage-based)</span> • <span className="text-secondary-600">Voice calls (+$99–199/mo)</span>
          </p>
        </motion.div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-center"
        >
          <Badge variant="success" className="text-sm px-4 py-1.5">
            14-day free trial on all plans • No credit card required
          </Badge>
        </motion.div>
      </Container>
    </section>
  );
}
