"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Server,
  Database,
  Wifi,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  Activity,
} from "lucide-react";

export function SystemStatus() {
  return (
    <Card className="bg-white border-blue-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow ">
      <h3 className="text-base sm:text-lg font-semibold text-blue-900 mb-4 sm:mb-6 flex items-center gap-2">
        <Activity className="w-5 h-5 text-emerald-500" />
        System Status
      </h3>

      <div className="space-y-3">
        {[
          {
            service: "Application Server",
            status: "operational",
            uptime: "99.9%",
            icon: <Server className="w-4 h-4" />,
            lastCheck: "2 mins ago",
          },
          {
            service: "Database",
            status: "operational",
            uptime: "99.8%",
            icon: <Database className="w-4 h-4" />,
            lastCheck: "1 min ago",
          },
          {
            service: "Network",
            status: "operational",
            uptime: "100%",
            icon: <Wifi className="w-4 h-4" />,
            lastCheck: "30 sec ago",
          },
          {
            service: "Security",
            status: "operational",
            uptime: "100%",
            icon: <Shield className="w-4 h-4" />,
            lastCheck: "5 mins ago",
          },
          {
            service: "Backup System",
            status: "warning",
            uptime: "98.5%",
            icon: <Clock className="w-4 h-4" />,
            lastCheck: "10 mins ago",
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-100 hover:bg-blue-100 transition"
          >
            <div className="flex items-center gap-3">
              {item.status === "operational" ? (
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              ) : (
                <AlertTriangle className="w-5 h-5 text-amber-500" />
              )}
              <div className="flex items-center gap-2">
                <div className="text-blue-600">{item.icon}</div>
                <div>
                  <p className="text-sm font-medium text-blue-900">
                    {item.service}
                  </p>
                  <p className="text-xs text-blue-600">
                    Checked {item.lastCheck}
                  </p>
                </div>
              </div>
            </div>
            <div className="text-right">
              <Badge
                className={
                  item.status === "operational"
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-500 text-white"
                }
              >
                {item.status}
              </Badge>
              <p className="text-xs text-blue-600 mt-1">{item.uptime}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
