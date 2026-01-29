"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const activityData = [
  {
    time: "2 mins ago",
    emoji: "👤",
    action: "Amit Patel punched in",
    detail: "Store #234 (Geo: ✓)",
  },
  {
    time: "5 mins ago",
    emoji: "💰",
    action: "Payroll processed",
    detail: "245 employees processed",
  },
  {
    time: "12 mins ago",
    emoji: "📋",
    action: "New requisition",
    detail: "Store #567 - Manager role",
  },
  {
    time: "18 mins ago",
    emoji: "🎯",
    action: "Interview completed",
    detail: "Sarah Khan (Passed)",
  },
  {
    time: "23 mins ago",
    emoji: "⚠️",
    action: "Late arrival alert",
    detail: "5 employees at Store #89",
  },
  {
    time: "34 mins ago",
    emoji: "✓",
    action: "Onboarding complete",
    detail: "Rahul Mehta",
  },
  {
    time: "1 hr ago",
    emoji: "📄",
    action: "Compliance docs uploaded",
    detail: "12 employees",
  },
];

export function ActivityStream() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2">
        <Card className="bg-white border-blue-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-lg">🕐</span>
              <h3 className="text-base sm:text-lg font-semibold text-blue-900">
                Recent Activity Stream
              </h3>
            </div>
            <Badge
              variant="outline"
              className="border-emerald-500 text-emerald-600 bg-emerald-50"
            >
              Live • Updates
            </Badge>
          </div>

          <div className="space-y-3">
            {activityData.map((item, idx) => (
              <div
                key={idx}
                className="flex gap-3 sm:gap-4 py-2 sm:py-3 px-3 rounded bg-white hover:bg-blue-100/50 transition-colors border border-blue-100 hover:border-blue-300"
              >
                <div className="text-xl sm:text-2xl flex-shrink-0">
                  {item.emoji}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs sm:text-sm text-blue-900">
                    <span className="font-medium">{item.action}</span>
                    <span className="text-blue-600"> • {item.detail}</span>
                  </p>
                  <p className="text-xs text-blue-500 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              className="text-xs bg-white border-blue-300 hover:bg-blue-100"
            >
              Load More
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs bg-white border-blue-300 hover:bg-blue-100"
            >
              Filter by Type
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-xs bg-white border-blue-300 hover:bg-blue-100"
            >
              Export Activity Log
            </Button>
          </div>
        </Card>
      </div>

      <Card className="bg-white border-blue-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📈</span>
              <h3 className="text-base sm:text-lg font-semibold text-blue-900">
                Today's Snapshot
              </h3>
            </div>
            <p className="text-xs text-blue-600 mt-1">As of 10:45 AM</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
              <p className="text-sm font-medium text-blue-700">Punched In</p>
              <p className="text-sm font-semibold text-blue-600">
                11,234 / 12,847
              </p>
            </div>
            <div className="text-xs text-blue-600 mb-2">87.4% Real-time</div>
            <div className="w-full bg-sky-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: "87.4%" }}
              />
            </div>
          </div>

          <div className="bg-white rounded p-3 border border-blue-200">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">On Time</span>
                <span className="font-semibold text-emerald-600">
                  10,456 (93.1%)
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Late</span>
                <span className="font-semibold text-amber-600">778 (6.9%)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Absent</span>
                <span className="font-semibold text-rose-600">1,613</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-blue-200">
                <span className="text-blue-700">On Leave</span>
                <span className="font-semibold text-blue-900">194</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-lg">👥</span>
              <div>
                <p className="text-blue-700">Current Active</p>
                <p className="font-semibold text-blue-600">11,234</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">📱</span>
              <div>
                <p className="text-blue-700">Offline Pending Sync</p>
                <p className="font-semibold text-amber-600">47</p>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-300 rounded p-3 text-center">
            <p className="text-xs font-semibold text-emerald-700">
              System Health
            </p>
            <p className="text-lg font-bold text-emerald-600 mt-1">Excellent</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
