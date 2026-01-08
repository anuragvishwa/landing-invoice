"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, CheckCircle, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InteractiveInvoiceMockup } from "@/components/illustrations/InteractiveInvoiceMockup";
import { QuickBooksLogo } from "@/components/illustrations/IntegrationLogos";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const trustPoints = [
  "Connected to QuickBooks",
  "No credit card required",
  "Setup in 5 minutes",
];

// Trust logos (company names as placeholders)
const trustLogos = [
  "TechCorp", "StartupHub", "DesignCo", "AgencyPro", "ConsultFirm"
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0 bg-mesh-gradient" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />

      {/* Animated gradient orbs - Reduced for performance */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 -left-20 w-96 h-96 bg-gradient-radial from-primary-400/30 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 -right-20 w-96 h-96 bg-gradient-radial from-amber-400/20 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/3 w-64 h-64 bg-gradient-radial from-primary-300/20 to-transparent rounded-full blur-2xl"
      />
      <motion.div
        animate={{
          scale: [1.1, 1, 1.1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-40 right-1/3 w-80 h-80 bg-gradient-radial from-indigo-400/20 to-transparent rounded-full blur-3xl"
      />

      {/* Floating decorative elements - Reduced for performance */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-1/4 w-4 h-4 bg-primary-400 rounded-full opacity-40"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 left-1/4 w-3 h-3 bg-amber-400 rounded-full opacity-50"
      />
      <motion.div
        animate={{ y: [-5, 15, -5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 right-20 w-2 h-2 bg-primary-500 rounded-full opacity-60"
      />
      <motion.div
        animate={{ y: [5, -10, 5], x: [-5, 5, -5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 left-1/3 w-3 h-3 bg-indigo-400 rounded-full opacity-40"
      />

      {/* Sparkle decorations */}
      <motion.div
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 right-1/5 opacity-30"
      >
        <Sparkles className="w-6 h-6 text-primary-400" />
      </motion.div>
      <motion.div
        animate={{
          rotate: [360, 180, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 left-1/5 opacity-20"
      >
        <Sparkles className="w-5 h-5 text-amber-400" />
      </motion.div>

      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Badge */}
            <motion.div variants={fadeInUp} className="mb-6">
              <Badge variant="default" className="gap-2 py-1.5 px-4">
                <QuickBooksLogo size="sm" />
                <span>For QuickBooks Users</span>
              </Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary-900 tracking-tight leading-tight"
            >
              Get Paid Faster.{" "}
              <span className="text-gradient">Avoid Cash Surprises.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={fadeInUp}
              className="mt-6 text-lg md:text-xl text-secondary-600 leading-relaxed max-w-xl"
            >
              Automated invoice follow-ups + cash-gap early warnings.
              Recover cash earlier without sounding pushy.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-col sm:flex-row gap-4"
            >
              <Button variant="glow" size="lg" className="group" asChild>
                <a
                  href="https://cal.com/anuragvishwa/invoice-15"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 15-min Call
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="/video">
                  <Play className="mr-2 w-4 h-4" />
                  See How It Works
                </a>
              </Button>
            </motion.div>

            {/* Trust Points */}
            <motion.div
              variants={fadeInUp}
              className="mt-8 flex flex-wrap gap-x-6 gap-y-2"
            >
              {trustPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-2 text-sm text-secondary-600"
                >
                  <CheckCircle className="w-4 h-4 text-primary-500" />
                  <span>{point}</span>
                </div>
              ))}
            </motion.div>

            {/* Trust Logos Row */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 pt-8 border-t border-secondary-200/50"
            >
              <p className="text-xs text-secondary-400 uppercase tracking-wider mb-4">
                Trusted by service businesses
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {trustLogos.map((logo, i) => (
                  <motion.div
                    key={logo}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="text-secondary-400 font-semibold text-sm hover:text-secondary-600 transition-colors"
                  >
                    {logo}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content - Interactive Mockup */}
          <div className="relative lg:pl-8">
            <InteractiveInvoiceMockup />
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
        >
          <span className="text-xs text-secondary-500">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-secondary-300 flex items-start justify-center p-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-secondary-400 rounded-full"
            />
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
