"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, DollarSign, ArrowRight, Clock } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { fadeInUp, staggerContainer } from "@/lib/animations";

export function ROISection() {
  const [invoiceValue, setInvoiceValue] = useState(5000);
  const [invoicesPerMonth, setInvoicesPerMonth] = useState(20);
  const [daysOverdue, setDaysOverdue] = useState(21);
  const [daysImprovement, setDaysImprovement] = useState(7);

  // Calculate ROI
  const currentCashTiedUp = invoicesPerMonth * invoiceValue * (daysOverdue / 30);
  const cashReleasedEarlier = invoicesPerMonth * invoiceValue * (daysImprovement / 30);
  const annualImpact = cashReleasedEarlier * 12;
  const monthlyPlanCost = 149; // Growth plan
  const roiMultiple = Math.round(cashReleasedEarlier / monthlyPlanCost);

  return (
    <section className="section-padding bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 relative overflow-hidden">
      {/* Background effects */}
      <motion.div
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute top-0 left-0 w-96 h-96 bg-gradient-radial from-primary-500/20 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{ opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-radial from-amber-500/15 to-transparent rounded-full blur-3xl"
      />

      <Container className="relative z-10">
        <SectionHeading
          badge="ROI Calculator"
          badgeVariant="success"
          title={
            <span className="text-white">
              Will This Actually{" "}
              <span className="text-gradient-light">Pay for Itself?</span>
            </span>
          }
          description={
            <span className="text-secondary-400">
              See how collecting invoices just a few days earlier impacts your cash position.
            </span>
          }
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {/* Calculator Inputs */}
          <motion.div
            variants={fadeInUp}
            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 lg:p-8 border border-white/10"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-primary-500/20 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-primary-400" />
              </div>
              <h3 className="text-lg font-semibold text-white">
                Your Numbers
              </h3>
            </div>

            <div className="space-y-8">
              {/* Invoice Value */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm text-secondary-400">
                    Average Invoice Value
                  </label>
                  <span className="text-sm font-semibold text-white">
                    ${invoiceValue.toLocaleString()}
                  </span>
                </div>
                <Slider
                  value={[invoiceValue]}
                  onValueChange={([val]) => setInvoiceValue(val)}
                  min={500}
                  max={50000}
                  step={500}
                />
              </div>

              {/* Invoices per Month */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm text-secondary-400">
                    Invoices per Month
                  </label>
                  <span className="text-sm font-semibold text-white">
                    {invoicesPerMonth}
                  </span>
                </div>
                <Slider
                  value={[invoicesPerMonth]}
                  onValueChange={([val]) => setInvoicesPerMonth(val)}
                  min={5}
                  max={100}
                  step={1}
                />
              </div>

              {/* Days Overdue */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm text-secondary-400">
                    Average Days Overdue
                  </label>
                  <span className="text-sm font-semibold text-white">
                    {daysOverdue} days
                  </span>
                </div>
                <Slider
                  value={[daysOverdue]}
                  onValueChange={([val]) => setDaysOverdue(val)}
                  min={7}
                  max={60}
                  step={1}
                />
              </div>

              {/* Expected Improvement */}
              <div>
                <div className="flex justify-between mb-3">
                  <label className="text-sm text-secondary-400">
                    Expected Days Faster
                  </label>
                  <span className="text-sm font-semibold text-primary-400">
                    {daysImprovement} days earlier
                  </span>
                </div>
                <Slider
                  value={[daysImprovement]}
                  onValueChange={([val]) => setDaysImprovement(val)}
                  min={3}
                  max={21}
                  step={1}
                />
              </div>
            </div>
          </motion.div>

          {/* Results */}
          <motion.div variants={fadeInUp} className="space-y-6">
            {/* Main result card */}
            <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-6 lg:p-8 shadow-glow">
              <div className="flex items-center gap-3 mb-4">
                <TrendingUp className="w-6 h-6 text-white" />
                <span className="text-primary-100 font-medium">
                  Cash Released Earlier
                </span>
              </div>
              <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                <AnimatedCounter
                  value={cashReleasedEarlier}
                  prefix="$"
                  suffix="/mo"
                />
              </div>
              <p className="text-primary-100 text-sm">
                By collecting {daysImprovement} days earlier
              </p>
            </div>

            {/* Secondary stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 backdrop-blur-lg rounded-xl p-5 border border-white/10">
                <div className="text-secondary-400 text-sm mb-1">
                  Annual Impact
                </div>
                <div className="text-2xl font-bold text-white">
                  <AnimatedCounter value={annualImpact} prefix="$" />
                </div>
              </div>
              <div className="bg-white/5 backdrop-blur-lg rounded-xl p-5 border border-white/10">
                <div className="text-secondary-400 text-sm mb-1">
                  ROI vs Plan Cost
                </div>
                <div className="text-2xl font-bold text-primary-400">
                  <AnimatedCounter value={roiMultiple} suffix="x" />
                </div>
              </div>
            </div>

            {/* Formula breakdown */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-5 border border-white/10">
              <div className="text-secondary-400 text-xs uppercase tracking-wider mb-3">
                The Math
              </div>
              <div className="text-sm text-secondary-300 space-y-1">
                <div>
                  {invoicesPerMonth} invoices x ${invoiceValue.toLocaleString()} avg x{" "}
                  {daysImprovement} days faster
                </div>
                <div className="text-primary-400 font-semibold">
                  = ${cashReleasedEarlier.toLocaleString()} cash sooner each
                  month
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button variant="glow" size="lg" className="w-full group" asChild>
              <a href="https://cal.com/anuragvishwa/invoice-15" target="_blank" rel="noopener noreferrer">
                See Your Actual Numbers
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </motion.div>
        </motion.div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-secondary-400 text-lg">
            Collect <span className="text-white font-semibold">even one</span>{" "}
            $5,000 invoice{" "}
            <span className="text-primary-400 font-semibold">7 days earlier</span>
            , and the monthly fee pays for itself.
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
