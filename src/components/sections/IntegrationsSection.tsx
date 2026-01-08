"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import {
  QuickBooksLogo,
  StripeLogo,
  SquareLogo,
  GmailLogo,
  OutlookLogo,
  SlackLogo,
} from "@/components/illustrations/IntegrationLogos";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const primaryIntegration = {
  name: "QuickBooks Online",
  description: "Our recommended integration for v1",
  features: [
    "Read-only OAuth connection",
    "Syncs invoices & payment status",
    "Customer payment history",
    "Real-time updates",
  ],
};

const optionalIntegrations = [
  {
    category: "Payments",
    description: "Payment status sync",
    items: [
      { name: "Stripe", Logo: StripeLogo },
      { name: "Square", Logo: SquareLogo },
    ],
  },
  {
    category: "Email",
    description: "Send from your inbox",
    items: [
      { name: "Gmail", Logo: GmailLogo },
      { name: "Outlook", Logo: OutlookLogo },
    ],
  },
  {
    category: "Notifications",
    description: "Get alerts where you work",
    items: [{ name: "Slack", Logo: SlackLogo }],
  },
];

export function IntegrationsSection() {
  return (
    <section id="integrations" className="section-padding bg-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-primary-50 to-transparent rounded-full opacity-50 blur-3xl" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Integrations"
          title="Connects to Your Existing Stack"
          description="Works with the tools you already use. No rip-and-replace required."
        />

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Primary Integration - QuickBooks */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#2CA01C]/5 to-[#2CA01C]/10 rounded-3xl p-8 border border-[#2CA01C]/20"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center">
                <QuickBooksLogo size="lg" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-secondary-900">
                    {primaryIntegration.name}
                  </h3>
                  <Badge className="bg-[#2CA01C] text-white border-0">
                    Recommended
                  </Badge>
                </div>
                <p className="text-secondary-600 text-sm">
                  {primaryIntegration.description}
                </p>
              </div>
            </div>

            <ul className="space-y-3">
              {primaryIntegration.features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle className="w-5 h-5 text-[#2CA01C]" />
                  <span className="text-secondary-700">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-6 pt-6 border-t border-[#2CA01C]/20">
              <p className="text-sm text-secondary-600">
                <strong>Not on QuickBooks?</strong> We can run a pilot via CSV
                export. Xero integration coming soon.
              </p>
            </div>
          </motion.div>

          {/* Optional Integrations */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <div className="text-sm font-medium text-secondary-500 uppercase tracking-wider">
              Optional Add-ons (Roadmap)
            </div>

            {optionalIntegrations.map((category) => (
              <motion.div
                key={category.category}
                variants={fadeInUp}
                className="bg-secondary-50 rounded-2xl p-6 border border-secondary-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold text-secondary-900">
                      {category.category}
                    </h4>
                    <p className="text-sm text-secondary-600">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 border border-secondary-200"
                    >
                      <item.Logo size="sm" />
                      <span className="text-sm font-medium text-secondary-700">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* SMS Note */}
            <div className="text-sm text-secondary-500 text-center">
              SMS reminders available on Growth and Pro plans
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
