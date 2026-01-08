"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  Clock,
  Eye,
  TrendingDown,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { cn } from "@/lib/utils";

const problems = [
  {
    icon: AlertTriangle,
    title: "Missed Payroll Risk",
    description:
      "Late payments cascade into real operational damage. A few slipped invoices can mean missing payroll or vendor bills.",
    isPrimary: true,
  },
  {
    icon: Clock,
    title: "Hours Chasing Clients",
    description:
      "Manually tracking who owes what, sending reminder emails, following up again... it's exhausting and awkward.",
    isPrimary: true,
  },
  {
    icon: Eye,
    title: "No Visibility Until Too Late",
    description:
      "You don't know which invoices are at risk until your bank balance tells you there's a problem.",
    isPrimary: false,
  },
  {
    icon: TrendingDown,
    title: "Cash Flow Anxiety",
    description:
      "That sinking feeling when you realize AR won't cover next month's expenses.",
    isPrimary: false,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: "easeOut"
    }
  })
};

export function ProblemSection() {
  return (
    <section className="section-padding bg-gradient-to-b from-white to-secondary-50/50 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-radial from-amber-100/40 to-transparent rounded-full blur-3xl" />

      <Container className="relative z-10">
        <SectionHeading
          badge="The Problem"
          badgeVariant="warning"
          title="Late payments don't just delay revenue"
          description="They create real operational damage that compounds over time."
        />

        {/* Staggered cards layout */}
        <div className="max-w-4xl mx-auto space-y-4">
          {problems.map((problem, index) => {
            const Icon = problem.icon;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={problem.title}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className={cn(
                  "flex",
                  isEven ? "justify-start" : "justify-end"
                )}
              >
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "relative rounded-2xl p-6 border transition-all duration-300 max-w-xl",
                    problem.isPrimary
                      ? "bg-white border-primary-200 hover:border-primary-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
                      : "bg-secondary-50/80 border-secondary-200 hover:border-amber-300 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]"
                  )}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        problem.isPrimary ? "bg-primary-100" : "bg-amber-100"
                      )}
                    >
                      <Icon className={cn(
                        "w-6 h-6",
                        problem.isPrimary ? "text-primary-600" : "text-amber-600"
                      )} />
                    </motion.div>

                    {/* Content */}
                    <div>
                      <h3 className="text-lg font-semibold text-secondary-900 mb-1.5">
                        {problem.title}
                      </h3>
                      <p className="text-secondary-600 text-sm leading-relaxed">
                        {problem.description}
                      </p>
                    </div>
                  </div>

                  {/* Visual connector dot */}
                  {index < problems.length - 1 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className={cn(
                        "absolute w-2 h-2 rounded-full",
                        isEven ? "-right-1 bottom-4" : "-left-1 bottom-4",
                        problem.isPrimary ? "bg-primary-300" : "bg-amber-300"
                      )}
                    />
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-secondary-700">
            Late payments aren&apos;t just annoying —{" "}
            <span className="text-amber-600 font-semibold">
              they&apos;re operationally dangerous.
            </span>
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
