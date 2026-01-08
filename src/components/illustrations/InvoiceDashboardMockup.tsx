"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Receipt,
  CheckCircle,
  Clock,
  AlertTriangle,
  Mail,
  DollarSign,
  TrendingUp,
  Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

const invoices = [
  {
    id: "INV-1234",
    client: "Acme Corp",
    amount: 5250,
    status: "overdue",
    daysOverdue: 14,
  },
  {
    id: "INV-1235",
    client: "TechStart Inc",
    amount: 3800,
    status: "sent",
    dueIn: 7,
  },
  {
    id: "INV-1236",
    client: "Design Studio",
    amount: 2100,
    status: "paid",
    paidDaysAgo: 2,
  },
];

const notifications = [
  {
    type: "reminder",
    message: "Reminder sent to Acme Corp",
    time: "Just now",
  },
  {
    type: "payment",
    message: "Payment received from Design Studio",
    time: "2 hours ago",
  },
  {
    type: "alert",
    message: "Cash gap warning: $8,200 shortfall in 3 weeks",
    time: "Today",
  },
];

export function InvoiceDashboardMockup() {
  const [activeNotification, setActiveNotification] = useState(0);
  const [showNotification, setShowNotification] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowNotification(false);
      setTimeout(() => {
        setActiveNotification((prev) => (prev + 1) % notifications.length);
        setShowNotification(true);
      }, 300);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="relative w-full max-w-lg"
    >
      {/* Main Dashboard Card */}
      <div className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-glass-lg border border-white/50 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary-500 to-primary-600 px-5 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-white" />
              <span className="font-semibold text-white">Collections Dashboard</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-white/80">Live</span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 p-4 border-b border-secondary-100">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-primary-600">
              <DollarSign className="w-4 h-4" />
              <span className="font-bold text-lg">$11,150</span>
            </div>
            <span className="text-xs text-secondary-500">Outstanding</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-amber-600">
              <Clock className="w-4 h-4" />
              <span className="font-bold text-lg">$5,250</span>
            </div>
            <span className="text-xs text-secondary-500">Overdue</span>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1 text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span className="font-bold text-lg">85%</span>
            </div>
            <span className="text-xs text-secondary-500">Collection Rate</span>
          </div>
        </div>

        {/* Invoice List */}
        <div className="p-4 space-y-3">
          {invoices.map((invoice, index) => (
            <motion.div
              key={invoice.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              className={cn(
                "flex items-center justify-between p-3 rounded-xl border",
                invoice.status === "overdue" && "bg-red-50 border-red-200",
                invoice.status === "sent" && "bg-blue-50 border-blue-200",
                invoice.status === "paid" && "bg-green-50 border-green-200"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    invoice.status === "overdue" && "bg-red-100",
                    invoice.status === "sent" && "bg-blue-100",
                    invoice.status === "paid" && "bg-green-100"
                  )}
                >
                  {invoice.status === "overdue" && (
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  )}
                  {invoice.status === "sent" && (
                    <Mail className="w-4 h-4 text-blue-600" />
                  )}
                  {invoice.status === "paid" && (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  )}
                </div>
                <div>
                  <div className="font-medium text-sm text-secondary-900">
                    {invoice.client}
                  </div>
                  <div className="text-xs text-secondary-500">{invoice.id}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold text-sm text-secondary-900">
                  ${invoice.amount.toLocaleString()}
                </div>
                <div
                  className={cn(
                    "text-xs",
                    invoice.status === "overdue" && "text-red-600",
                    invoice.status === "sent" && "text-blue-600",
                    invoice.status === "paid" && "text-green-600"
                  )}
                >
                  {invoice.status === "overdue" &&
                    `${invoice.daysOverdue} days overdue`}
                  {invoice.status === "sent" && `Due in ${invoice.dueIn} days`}
                  {invoice.status === "paid" &&
                    `Paid ${invoice.paidDaysAgo} days ago`}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Floating Notification */}
      <AnimatePresence mode="wait">
        {showNotification && (
          <motion.div
            key={activeNotification}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 50, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="absolute -right-4 top-20 bg-white rounded-xl shadow-elevated border border-secondary-200 p-3 max-w-[220px]"
          >
            <div className="flex items-start gap-2">
              <div
                className={cn(
                  "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                  notifications[activeNotification].type === "reminder" &&
                    "bg-blue-100",
                  notifications[activeNotification].type === "payment" &&
                    "bg-green-100",
                  notifications[activeNotification].type === "alert" &&
                    "bg-amber-100"
                )}
              >
                {notifications[activeNotification].type === "reminder" && (
                  <Mail className="w-4 h-4 text-blue-600" />
                )}
                {notifications[activeNotification].type === "payment" && (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                )}
                {notifications[activeNotification].type === "alert" && (
                  <Bell className="w-4 h-4 text-amber-600" />
                )}
              </div>
              <div>
                <p className="text-xs font-medium text-secondary-900">
                  {notifications[activeNotification].message}
                </p>
                <p className="text-xs text-secondary-500 mt-0.5">
                  {notifications[activeNotification].time}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Decorative Elements */}
      <motion.div
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-8 bottom-20 w-16 h-16 bg-gradient-to-br from-primary-400 to-primary-500 rounded-2xl opacity-20 blur-xl"
      />
      <motion.div
        animate={{ y: [5, -5, 5] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-12 bottom-40 w-20 h-20 bg-gradient-to-br from-amber-400 to-amber-500 rounded-full opacity-20 blur-xl"
      />
    </motion.div>
  );
}
