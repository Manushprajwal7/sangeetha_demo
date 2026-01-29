"use client";

import {
  LineChart,
  Line,
  ComposedChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Users,
  CheckCircle,
  IndianRupeeIcon,
  ClipboardList,
  TrendingDown,
  Shield,
  AlertCircle,
  IndianRupee,
} from "lucide-react";
import { KPICard } from "@/components/kpi-card";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { IndiaMap } from "@/components/india-map";
import { RiskHeatmap } from "@/components/risk-heatmap";
import { AIAuditPanel } from "@/components/ai-audit-panel";
import { ActionCenter } from "@/components/action-center";
import { SystemStatus } from "@/components/system-status";
import { ActivityStream } from "@/components/activity-stream";

// Mock data
const attendanceData = [
  { day: "Mon", present: 11500, onTime: 10800, late: 700, absent: 1347 },
  { day: "Tue", present: 11600, onTime: 10900, late: 700, absent: 1247 },
  { day: "Wed", present: 11650, onTime: 10950, late: 700, absent: 1197 },
  { day: "Thu", present: 11700, onTime: 11000, late: 700, absent: 1147 },
  { day: "Fri", present: 11200, onTime: 10300, late: 900, absent: 1647 },
  { day: "Sat", present: 8500, onTime: 8100, late: 400, absent: 4347 },
];

const payrollData = [
  { month: "Aug", actual: 24.2, budget: 25.2, forecast: 24.1 },
  { month: "Sep", actual: 24.5, budget: 25.2, forecast: 24.3 },
  { month: "Oct", actual: 24.8, budget: 25.2, forecast: 24.5 },
  { month: "Nov", actual: 25.1, budget: 26.0, forecast: 25.8 },
  { month: "Dec", actual: 25.5, budget: 26.5, forecast: 26.2 },
  { month: "Jan", actual: 24.8, budget: 25.2, forecast: 24.9 },
];

const alerts = [
  {
    severity: "critical",
    title: "Store #156 (Delhi)",
    description: "15% absent today - Action: Manager notified, backup called",
    time: "2 hours ago",
  },
  {
    severity: "critical",
    title: "Payroll Anomaly",
    description:
      "₹2.3L variance detected (Store #89) - Requires finance review",
    time: "1 hour ago",
  },
  {
    severity: "critical",
    title: "Compliance Alert",
    description: "47 employees have documents expiring in 7 days",
    time: "30 min ago",
  },
  {
    severity: "warning",
    title: "Geo-fence Violations",
    description: "23 instances detected today",
    time: "15 min ago",
  },
];

const activityStream = [
  {
    time: "2 mins ago",
    icon: "👤",
    action: "Amit Patel punched in",
    detail: "Store #234 (Geo: ✓)",
  },
  {
    time: "5 mins ago",
    icon: "💰",
    action: "Payroll processed",
    detail: "245 employees",
  },
  {
    time: "12 mins ago",
    icon: "�",
    action: "New requisition",
    detail: "Store #567 - Manager role",
  },
  {
    time: "18 mins ago",
    icon: "🎯",
    action: "Interview completed",
    detail: "Sarah Khan (Passed)",
  },
  {
    time: "23 mins ago",
    icon: "⚠️",
    action: "Late arrival alert",
    detail: "5 employees at Store #89",
  },
  {
    time: "34 mins ago",
    icon: "✓",
    action: "Onboarding complete",
    detail: "Rahul Mehta",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 p-2 sm:p-4 lg:p-6">
      {/* Page Header */}
      <div className="mb-4 sm:mb-6">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black-900 mb-2">
          Manager Dashboard
        </h1>
        <p className="text-sm sm:text-base text-blue-700">
          Welcome back, Pavan - Sangeetha Manager at Pan-India Operations
        </p>
      </div>

      {/* Row 1: KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 ">
        <KPICard
          title="TOTAL WORKFORCE"
          value="12,847"
          icon={<Users size={14} />}
          trend={{ direction: "up", percentage: 2.3, label: "vs last month" }}
          status="good"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Active</p>
                <p className="text-black font-semibold">12,653</p>
              </div>
              <div>
                <p className="text-blue-600">On Leave</p>
                <p className="text-black font-semibold">194</p>
              </div>
            </div>
          }
        />

        <KPICard
          title="ATTENDANCE COMPLIANCE"
          value="96.8%"
          icon={<CheckCircle size={14} />}
          trend={{ direction: "up", percentage: 1.2, label: "vs last week" }}
          status="excellent"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Target</p>
                <p className="text-black font-semibold">95%</p>
              </div>
              <div>
                <p className="text-blue-600">Violations</p>
                <p className="text-black font-semibold">47</p>
              </div>
            </div>
          }
        />

        <KPICard
          title="MONTHLY PAYROLL"
          value="₹24.8 Cr"
          icon={<IndianRupeeIcon size={14} />}
          trend={{ direction: "down", percentage: 3.1, label: "vs last month" }}
          status="good"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Budget</p>
                <p className="text-black font-semibold">₹25.2 Cr</p>
              </div>
              <div>
                <p className="text-blue-600">Saved</p>
                <p className="text-emerald-600 font-semibold">1.6%</p>
              </div>
            </div>
          }
        />

        <KPICard
          title="OPEN REQUISITIONS"
          value="127"
          icon={<ClipboardList size={14} />}
          trend={{ direction: "up", percentage: 15, label: "new this week" }}
          status="warning"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Critical</p>
                <p className="text-black font-semibold">23</p>
              </div>
              <div>
                <p className="text-blue-600">Pending</p>
                <p className="text-black font-semibold">67</p>
              </div>
            </div>
          }
        />

        <KPICard
          title="ATTRITION RATE (TTM)"
          value="18.3%"
          icon={<TrendingDown size={14} />}
          trend={{
            direction: "down",
            percentage: 2.1,
            label: "vs last quarter",
          }}
          status="good"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Voluntary</p>
                <p className="text-black font-semibold">14.2%</p>
              </div>
              <div>
                <p className="text-blue-600">Involuntary</p>
                <p className="text-black font-semibold">4.1%</p>
              </div>
            </div>
          }
        />

        <KPICard
          title="COMPLIANCE HEALTH"
          value="94/100"
          icon={<Shield size={14} />}
          status="excellent"
          footer={
            <div className="flex gap-2 text-[10px] flex-wrap">
              <div>
                <p className="text-blue-600">Grade</p>
                <p className="text-emerald-600 font-bold text-base">A</p>
              </div>
              <div>
                <p className="text-blue-600">Critical Items</p>
                <p className="text-black font-semibold">3</p>
              </div>
            </div>
          }
        />
      </div>

      {/* Row 2: Large Visualization Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Workforce Distribution Map */}
        <div className="lg:col-span-1">
          <IndiaMap />
        </div>

        {/* Attendance Trends */}
        <div className="lg:col-span-1">
          <Card className="p-4 sm:p-6 border-blue-200 bg-white h-full shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-blue-900">
                Attendance Trends (Last 6 Days)
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                Export
              </Button>
            </div>
            <div className="w-full h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#bfdbfe" />
                  <XAxis dataKey="day" stroke="#1e40af" fontSize={12} />
                  <YAxis stroke="#1e40af" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #bfdbfe",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px rgba(30, 64, 175, 0.1)",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Line
                    type="monotone"
                    dataKey="present"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    name="Present"
                  />
                  <Line
                    type="monotone"
                    dataKey="onTime"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="On Time"
                  />
                  <Line
                    type="monotone"
                    dataKey="late"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    name="Late"
                  />
                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke="#ef4444"
                    strokeWidth={2}
                    name="Absent"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Payroll Analysis */}
        <div className="lg:col-span-1">
          <Card className="p-4 sm:p-6 border-blue-200 bg-white h-full shadow-sm hover:shadow-md transition-shadow">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <h3 className="text-base sm:text-lg font-semibold text-blue-900">
                Payroll Analysis & Forecast
              </h3>
              <Button
                variant="ghost"
                size="sm"
                className="text-xs text-blue-600 hover:text-blue-700 hover:bg-blue-50"
              >
                View Details
              </Button>
            </div>
            <div className="w-full h-[250px] sm:h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={payrollData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#bfdbfe" />
                  <XAxis dataKey="month" stroke="#1e40af" fontSize={12} />
                  <YAxis stroke="#1e40af" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid #bfdbfe",
                      borderRadius: "8px",
                      boxShadow: "0 4px 6px rgba(30, 64, 175, 0.1)",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar
                    dataKey="actual"
                    fill="#0ea5e9"
                    name="Actual Payout"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    type="monotone"
                    dataKey="budget"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Budget"
                  />
                  <Line
                    type="monotone"
                    dataKey="forecast"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Forecast"
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* Row 3: Risk & AI Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Risk Heatmap - 1 column */}
        <div className="lg:col-span-1 space-y-4 sm:space-y-6">
          <RiskHeatmap />
          <SystemStatus />
        </div>

        {/* AI Audit Panel - 2 columns */}
        <div className="lg:col-span-2">
          <AIAuditPanel />
        </div>
      </div>

      {/* Row 4: Operational Health Monitor */}
      <Card className="p-4 sm:p-6 border-blue-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 mb-4 sm:mb-6">
          <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
          <h3 className="text-base sm:text-lg font-semibold text-blue-900">
            Operational Health Monitor
          </h3>
        </div>
        <Tabs defaultValue="critical" className="space-y-4">
          <TabsList className="bg-blue-50 border border-blue-200 w-full sm:w-auto grid grid-cols-3 sm:inline-grid">
            <TabsTrigger
              value="critical"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-blue-700 text-xs sm:text-sm"
            >
              Critical (3)
            </TabsTrigger>
            <TabsTrigger
              value="warning"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-blue-700 text-xs sm:text-sm"
            >
              Warnings (12)
            </TabsTrigger>
            <TabsTrigger
              value="info"
              className="data-[state=active]:bg-blue-600 data-[state=active]:text-white text-blue-700 text-xs sm:text-sm"
            >
              Info (31)
            </TabsTrigger>
          </TabsList>
          <TabsContent value="critical" className="space-y-3">
            {alerts.map((alert, idx) => (
              <div
                key={idx}
                className="border border-blue-200 rounded-lg p-3 sm:p-4 hover:bg-blue-50 transition bg-white"
              >
                <div className="flex flex-col sm:flex-row items-start justify-between mb-2 gap-2">
                  <h4 className="font-semibold text-blue-900 text-sm sm:text-base">
                    {alert.title}
                  </h4>
                  <Badge
                    variant={
                      alert.severity === "critical" ? "destructive" : "outline"
                    }
                    className="self-start"
                  >
                    {alert.severity}
                  </Badge>
                </div>
                <p className="text-xs sm:text-sm text-blue-700 mb-2">
                  {alert.description}
                </p>
                <p className="text-xs text-blue-500">{alert.time}</p>
              </div>
            ))}
          </TabsContent>
          <TabsContent value="warning" className="text-sm text-blue-700">
            View warning details...
          </TabsContent>
          <TabsContent value="info" className="text-sm text-blue-700">
            View information details...
          </TabsContent>
        </Tabs>
      </Card>

      {/* Row 5: Action Center */}
      <ActionCenter />

      {/* Row 6: Activity Stream & Daily Snapshot */}
      <ActivityStream />
    </div>
  );
}
