"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Zap, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const trustPoints = [
  "14-day free trial",
  "No credit card required",
  "Cancel anytime",
  "Setup in 5 minutes",
];

// Floating particle component
function FloatingParticle({ delay, duration, x, y, size }: {
  delay: number;
  duration: number;
  x: string;
  y: string;
  size: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{
        opacity: [0, 0.6, 0],
        scale: [0, 1, 0],
        y: [-20, -60, -100],
      }}
      transition={{
        delay,
        duration,
        repeat: Infinity,
        repeatDelay: Math.random() * 2,
        ease: "easeOut",
      }}
      style={{ left: x, top: y }}
      className="absolute pointer-events-none"
    >
      <div
        className="rounded-full bg-primary-400"
        style={{ width: size, height: size }}
      />
    </motion.div>
  );
}

export function CTASection() {
  // Generate random particles
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 2,
    x: `${Math.random() * 100}%`,
    y: `${50 + Math.random() * 50}%`,
    size: 2 + Math.random() * 4,
  }));

  return (
    <section className="section-padding bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 relative overflow-hidden">
      {/* Background effects */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-primary-500/20 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-20 -right-20 w-96 h-96 bg-gradient-radial from-amber-500/15 to-transparent rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.1, 0.2, 0.1],
        }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-20 -left-20 w-80 h-80 bg-gradient-radial from-indigo-500/15 to-transparent rounded-full blur-3xl"
      />

      {/* Floating particles */}
      {particles.map((particle) => (
        <FloatingParticle key={particle.id} {...particle} />
      ))}

      {/* Sparkle decorations */}
      <motion.div
        animate={{
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/5"
      >
        <Sparkles className="w-6 h-6 text-primary-400" />
      </motion.div>
      <motion.div
        animate={{
          rotate: [360, 180, 0],
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.3, 0.15],
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/3 right-1/5"
      >
        <Sparkles className="w-5 h-5 text-amber-400" />
      </motion.div>

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-6">
            <Badge variant="success" className="gap-2 py-1.5 px-4">
              <Zap className="w-3 h-3" />
              Ready to get paid faster?
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={fadeInUp}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mb-6"
          >
            Stop Chasing Invoices.{" "}
            <span className="text-gradient-light">Start Collecting Them.</span>
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-lg text-secondary-400 mb-8 max-w-xl mx-auto"
          >
            Get collections on autopilot and see cash issues early.
            Join hundreds of service businesses who&apos;ve automated their collections.
          </motion.p>

          {/* Steps preview */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-4 mb-8 text-sm"
          >
            {[
              "Connect QuickBooks",
              "Approve your templates",
              "Turn on follow-ups",
              "Start getting paid faster",
            ].map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="flex items-center gap-2 text-secondary-300"
              >
                <CheckCircle className="w-4 h-4 text-primary-400" />
                <span>{step}</span>
                {index < 3 && (
                  <ArrowRight className="w-3 h-3 text-secondary-600 ml-2" />
                )}
              </motion.div>
            ))}
          </motion.div>

          {/* CTAs with enhanced glow */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-8"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 20px rgba(59, 130, 246, 0.4)",
                  "0 0 40px rgba(59, 130, 246, 0.6)",
                  "0 0 20px rgba(59, 130, 246, 0.4)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="rounded-xl"
            >
              <Button variant="glow" size="xl" className="group w-full sm:w-auto" asChild>
                <a
                  href="https://cal.com/anuragvishwa/invoice-15"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Book a 15-min Call
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
              </Button>
            </motion.div>
            <Button
              variant="outline"
              size="xl"
              className="border-white/20 text-white hover:bg-white/10"
              asChild
            >
              <a
                href="https://cal.com/anuragvishwa/invoice-15"
                target="_blank"
                rel="noopener noreferrer"
              >
                Start Free Trial
              </a>
            </Button>
          </motion.div>

          {/* Trust points */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap justify-center gap-x-6 gap-y-2"
          >
            {trustPoints.map((point, index) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center gap-2 text-sm text-secondary-400"
              >
                <CheckCircle className="w-4 h-4 text-primary-500" />
                <span>{point}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact alternative */}
          <motion.p
            variants={fadeInUp}
            className="mt-8 text-sm text-secondary-500"
          >
            Or email us at{" "}
            <a
              href="mailto:founder@yourdomain.com"
              className="text-primary-400 hover:text-primary-300 transition-colors"
            >
              founder@yourdomain.com
            </a>
          </motion.p>
        </motion.div>
      </Container>
    </section>
  );
}
