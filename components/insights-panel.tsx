"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, AlertTriangle, TrendingUp, Brain, Zap } from "lucide-react";

export function InsightsPanel() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed right-0 top-16 bottom-0 w-80 sm:w-96 bg-white border-l border-blue-200 z-30 overflow-y-auto shadow-lg">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-blue-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-600" />
          <h2 className="font-semibold text-blue-900">AI Insights</h2>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8 text-blue-600 hover:bg-blue-100"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Real-time Alerts */}
        <div>
          <h3 className="text-xs font-semibold text-blue-700 uppercase mb-3 flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 text-rose-500" />
            Real-Time Alerts
          </h3>

          <div className="space-y-2">
            <InsightCard
              severity="critical"
              title="Attendance Crisis: Store #156"
              description="15% absent today (1,825 employees). Backup staffing initiated. Manager notified."
              action="View Details"
            />

            <InsightCard
              severity="warning"
              title="Payroll Variance Detected"
              description="Store #89 shows ₹2.3L anomaly. Auto-flagged for finance review."
              action="Investigate"
            />

            <InsightCard
              severity="warning"
              title="47 Expiring Documents"
              description="Compliance documents expiring in 7 days. Auto-reminders queued."
              action="Send Reminders"
            />
          </div>
        </div>

        {/* Compliance Warnings */}
        <div className="pt-4 border-t border-blue-200">
          <h3 className="text-xs font-semibold text-blue-700 uppercase mb-3 flex items-center gap-2">
            <Zap className="w-3 h-3 text-amber-500" />
            Compliance Warnings
          </h3>

          <div className="space-y-2">
            <div className="bg-blue-50 rounded p-3 border border-blue-200">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-medium text-blue-900">
                  Geo-fence Violations
                </p>
                <Badge className="bg-amber-500 text-white text-xs">323</Badge>
              </div>
              <p className="text-xs text-blue-700 mb-2">
                323 instances detected today. Pattern analysis ongoing.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs h-7 bg-white border-blue-300 text-blue-700 hover:bg-blue-100"
              >
                View Violations
              </Button>
            </div>

            <div className="bg-blue-50 rounded p-3 border border-blue-200">
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-medium text-blue-900">
                  Overtime Threshold
                </p>
                <Badge className="bg-amber-500 text-white text-xs">88</Badge>
              </div>
              <p className="text-xs text-blue-700 mb-2">
                88 employees exceeded monthly limits this week.
              </p>
              <Button
                variant="outline"
                size="sm"
                className="w-full text-xs h-7 bg-white border-blue-300 text-blue-700 hover:bg-blue-100"
              >
                Review List
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pt-4 border-t border-blue-200">
          <h3 className="text-xs font-semibold text-blue-700 uppercase mb-3">
            Quick Actions
          </h3>

          <div className="space-y-2">
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-8 bg-white hover:bg-blue-100 border-blue-200 text-blue-700"
            >
              📞 Notify Store Managers
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-8 bg-white hover:bg-blue-100 border-blue-200 text-blue-700"
            >
              📧 Bulk Email Campaign
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-8 bg-white hover:bg-blue-100 border-blue-200 text-blue-700"
            >
              📊 Export Report
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start text-xs h-8 bg-white hover:bg-blue-100 border-blue-200 text-blue-700"
            >
              ⚙️ Configure Alerts
            </Button>
          </div>
        </div>

        {/* Recent Activity Feed */}
        <div className="pt-4 border-t border-blue-200">
          <h3 className="text-xs font-semibold text-blue-700 uppercase mb-3">
            Recent Activity
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex gap-2 pb-2 border-b border-blue-200">
              <div className="text-lg flex-shrink-0">👤</div>
              <div className="flex-1 min-w-0">
                <p className="text-blue-900">Amit Patel punched in</p>
                <p className="text-blue-600">2 mins ago • Store #234</p>
              </div>
            </div>

            <div className="flex gap-2 pb-2 border-b border-blue-200">
              <div className="text-lg flex-shrink-0">💰</div>
              <div className="flex-1 min-w-0">
                <p className="text-blue-900">Payroll processed</p>
                <p className="text-blue-600">5 mins ago • 245 employees</p>
              </div>
            </div>

            <div className="flex gap-2 pb-2 border-b border-blue-200">
              <div className="text-lg flex-shrink-0">📋</div>
              <div className="flex-1 min-w-0">
                <p className="text-blue-900">New requisition created</p>
                <p className="text-blue-600">12 mins ago • Store #567</p>
              </div>
            </div>

            <div className="flex gap-2">
              <div className="text-lg flex-shrink-0">✓</div>
              <div className="flex-1 min-w-0">
                <p className="text-blue-900">Onboarding completed</p>
                <p className="text-blue-600">34 mins ago • Rahul Mehta</p>
              </div>
            </div>
          </div>
        </div>

        {/* Predictive Insights */}
        <div className="pt-4 border-t border-blue-200">
          <h3 className="text-xs font-semibold text-blue-700 uppercase mb-3 flex items-center gap-2">
            <TrendingUp className="w-3 h-3 text-emerald-500" />
            Predictions
          </h3>

          <div className="space-y-2 text-xs">
            <div className="bg-rose-50 border border-rose-200 rounded p-2">
              <p className="font-medium text-rose-800">Flight Risk Alert</p>
              <p className="text-rose-700 text-xs mt-1">
                67 employees at high flight risk in next 90 days
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded p-2">
              <p className="font-medium text-amber-800">Budget Warning</p>
              <p className="text-amber-700 text-xs mt-1">
                Payroll will exceed budget by 1.2L in February
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded p-2">
              <p className="font-medium text-blue-800">SLA Risk</p>
              <p className="text-blue-700 text-xs mt-1">
                12 requisitions likely to miss deadline
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InsightCard({
  severity,
  title,
  description,
  action,
}: {
  severity: "critical" | "warning" | "info";
  title: string;
  description: string;
  action: string;
}) {
  const colorMap = {
    critical: {
      bg: "bg-rose-50",
      border: "border-rose-200",
      title: "text-rose-800",
      text: "text-rose-700",
    },
    warning: {
      bg: "bg-amber-50",
      border: "border-amber-200",
      title: "text-amber-800",
      text: "text-amber-700",
    },
    info: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      title: "text-blue-800",
      text: "text-blue-700",
    },
  };

  const colors = colorMap[severity];

  return (
    <div className={`${colors.bg} border ${colors.border} rounded p-3`}>
      <p className={`text-sm font-medium ${colors.title}`}>{title}</p>
      <p className={`text-xs ${colors.text} mt-1 mb-2`}>{description}</p>
      <Button
        variant="outline"
        size="sm"
        className="w-full text-xs h-7 bg-white border-blue-300 text-blue-700 hover:bg-blue-100"
      >
        {action}
      </Button>
    </div>
  );
}
