"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeInUp } from "@/lib/animations";

const faqs = [
  {
    question: 'Is this an "AI CFO"?',
    answer:
      "No. We focus on the part of finance that most businesses feel every week: getting paid and avoiding cash surprises. We don't do forecasting, budgeting, or financial planning. We do two things well: automated follow-ups and cash-gap visibility. We can expand into broader CFO workflows later, but v1 is focused.",
  },
  {
    question: "Will this spam my customers?",
    answer:
      "Absolutely not. You set the tone (friendly to firm), cadence (timing between reminders), escalation rules, and stop conditions. You can also require approval for escalations. Our default sequences are professionally worded and respectful. Most customers actually appreciate gentle reminders.",
  },
  {
    question: "What if my QuickBooks data is messy?",
    answer:
      "We'll still help, but your results depend on invoices being up to date and payments being marked correctly. We'll flag inconsistencies instead of pretending everything is clean. The system can say 'insufficient data' instead of bluffing—every alert links back to invoice ID, customer, due date, and amount.",
  },
  {
    question: "Can it send emails from my domain?",
    answer:
      "Yes, on Growth and Pro plans. Emails will come from you@yourcompany.com, not our domain. This looks more professional and builds trust with your customers. You can also start with 'drafts only' mode if you want to review messages before they go out.",
  },
  {
    question: "Do you support Xero?",
    answer:
      "Not yet, but it's on our roadmap. We can run a CSV-based pilot right now if you're not on QuickBooks. Just export your invoices and we'll set up the system manually. Join our waitlist for Xero and we'll notify you when it's ready.",
  },
  {
    question: "Is my QuickBooks data secure?",
    answer:
      "Yes. We use read-only OAuth connections—we never store your QuickBooks credentials. All data is encrypted in transit and at rest. We only pull the data we need: open invoices, due dates, payment status, and customer payment history. We don't access your full financial records.",
  },
  {
    question: "What happens if I cancel?",
    answer:
      "You can export your data anytime. Pending follow-up sequences will stop immediately. No penalty, no hassle. We want you to stay because the product works, not because you're locked in.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="section-padding bg-secondary-50 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dot-pattern opacity-30" />

      <Container className="relative z-10">
        <SectionHeading
          badge="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about getting started."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-white rounded-xl border border-secondary-200 px-6 data-[state=open]:shadow-card"
                >
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-secondary-600 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>
      </Container>
    </section>
  );
}
