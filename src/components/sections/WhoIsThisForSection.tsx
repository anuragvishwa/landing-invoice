"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Receipt,
  DollarSign,
  Clock,
  Users,
  Briefcase,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { QuickBooksLogo } from "@/components/illustrations/IntegrationLogos";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const idealCustomers = [
  {
    icon: Briefcase,
    title: "Service Businesses",
    description: "Agencies, consultants, IT shops, recruiters, contractors",
  },
  {
    icon: Receipt,
    title: "QuickBooks Users",
    description: "Using QuickBooks Online (or Xero) with a bank feed",
  },
  {
    icon: DollarSign,
    title: "$20k+ Monthly AR",
    description: "Have significant invoicing or recurring accounts receivable",
  },
  {
    icon: Clock,
    title: "Feel the Cash Swings",
    description: "Experience cash flow anxiety even when business is 'doing fine'",
  },
];

export function WhoIsThisForSection() {
  return (
    <section className="section-padding bg-secondary-50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-money-pattern opacity-50" />

      <Container className="relative z-10">
        <SectionHeading
          badge="Best Fit"
          title="Built for Invoice-Based Businesses"
          description="If you invoice customers and feel cash flow swings, this is for you."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {idealCustomers.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                className="bg-white rounded-2xl p-6 border border-secondary-200 hover:border-primary-300 hover:shadow-card-hover transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-secondary-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-secondary-600">{item.description}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* QuickBooks emphasis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col items-center"
        >
          <div className="flex items-center gap-4 bg-white rounded-2xl px-8 py-5 border border-secondary-200 shadow-soft">
            <QuickBooksLogo size="lg" />
            <div>
              <div className="font-semibold text-secondary-900">
                Connected to QuickBooks
              </div>
              <div className="text-sm text-secondary-600">
                Read-only sync • SOC 2 compliant • Setup in minutes
              </div>
            </div>
          </div>

          <p className="mt-6 text-sm text-secondary-500 text-center max-w-md">
            Not on QuickBooks? We can still run a pilot via CSV export.
            Xero integration coming soon.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
