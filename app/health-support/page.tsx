"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Activity,
  Heart,
  Shield,
  AlertCircle,
  CheckCircle,
  Phone,
  Mail,
  MessageSquare,
  FileText,
  Download,
  ExternalLink,
  Clock,
  Users,
  Zap,
  TrendingUp,
} from "lucide-react";

export default function HealthSupportPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">
          Health & Support
        </h1>
        <p className="text-base text-blue-700">
          System health monitoring, employee wellness programs, and support
          resources
        </p>
      </div>

      {/* System Health Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <Activity className="w-8 h-8 text-emerald-500" />
            <Badge className="bg-emerald-500 text-white">Healthy</Badge>
          </div>
          <h3 className="text-sm font-semibold text-blue-700 mb-2">
            SYSTEM STATUS
          </h3>
          <p className="text-3xl font-bold text-blue-900">99.8%</p>
          <p className="text-xs text-blue-600 mt-1">Uptime (30 days)</p>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <Heart className="w-8 h-8 text-rose-500" />
            <Badge className="bg-rose-500 text-white">Active</Badge>
          </div>
          <h3 className="text-sm font-semibold text-blue-700 mb-2">
            WELLNESS PROGRAMS
          </h3>
          <p className="text-3xl font-bold text-blue-900">8,234</p>
          <p className="text-xs text-blue-600 mt-1">Enrolled employees</p>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <Shield className="w-8 h-8 text-blue-500" />
            <Badge className="bg-blue-500 text-white">Secure</Badge>
          </div>
          <h3 className="text-sm font-semibold text-blue-700 mb-2">
            DATA SECURITY
          </h3>
          <p className="text-3xl font-bold text-blue-900">A+</p>
          <p className="text-xs text-blue-600 mt-1">Security grade</p>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-4">
            <Users className="w-8 h-8 text-amber-500" />
            <Badge className="bg-amber-500 text-white">24/7</Badge>
          </div>
          <h3 className="text-sm font-semibold text-blue-700 mb-2">
            SUPPORT TICKETS
          </h3>
          <p className="text-3xl font-bold text-blue-900">23</p>
          <p className="text-xs text-blue-600 mt-1">Open tickets</p>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="system" className="space-y-6">
        <TabsList className="bg-blue-50 border border-blue-200">
          <TabsTrigger
            value="system"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            System Health
          </TabsTrigger>
          <TabsTrigger
            value="wellness"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Employee Wellness
          </TabsTrigger>
          <TabsTrigger
            value="support"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Support Center
          </TabsTrigger>
          <TabsTrigger
            value="resources"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Resources
          </TabsTrigger>
        </TabsList>

        {/* System Health Tab */}
        <TabsContent value="system" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* System Performance */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" />
                System Performance
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-blue-700">
                      API Response Time
                    </span>
                    <span className="text-sm font-semibold text-emerald-600">
                      142ms
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full"
                      style={{ width: "95%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-blue-700">
                      Database Performance
                    </span>
                    <span className="text-sm font-semibold text-emerald-600">
                      98.5%
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full"
                      style={{ width: "98.5%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-blue-700">Server Load</span>
                    <span className="text-sm font-semibold text-amber-600">
                      67%
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-amber-500 h-2 rounded-full"
                      style={{ width: "67%" }}
                    ></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-blue-700">Memory Usage</span>
                    <span className="text-sm font-semibold text-blue-600">
                      54%
                    </span>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: "54%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Service Status */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-blue-500" />
                Service Status
              </h3>
              <div className="space-y-3">
                {[
                  {
                    name: "Authentication Service",
                    status: "operational",
                    uptime: "100%",
                  },
                  {
                    name: "Payroll Processing",
                    status: "operational",
                    uptime: "99.9%",
                  },
                  {
                    name: "Attendance Tracking",
                    status: "operational",
                    uptime: "99.8%",
                  },
                  {
                    name: "Biometric Integration",
                    status: "operational",
                    uptime: "99.7%",
                  },
                  {
                    name: "Email Notifications",
                    status: "degraded",
                    uptime: "98.2%",
                  },
                  {
                    name: "Report Generation",
                    status: "operational",
                    uptime: "99.5%",
                  },
                ].map((service, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-100"
                  >
                    <div className="flex items-center gap-3">
                      {service.status === "operational" ? (
                        <CheckCircle className="w-5 h-5 text-emerald-500" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-amber-500" />
                      )}
                      <span className="text-sm font-medium text-blue-900">
                        {service.name}
                      </span>
                    </div>
                    <div className="text-right">
                      <Badge
                        className={
                          service.status === "operational"
                            ? "bg-emerald-500 text-white"
                            : "bg-amber-500 text-white"
                        }
                      >
                        {service.status}
                      </Badge>
                      <p className="text-xs text-blue-600 mt-1">
                        {service.uptime} uptime
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Incidents */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Recent Incidents & Maintenance
            </h3>
            <div className="space-y-3">
              {[
                {
                  date: "Jan 28, 2026",
                  title: "Scheduled Maintenance",
                  status: "Completed",
                  type: "maintenance",
                },
                {
                  date: "Jan 25, 2026",
                  title: "Email Service Degradation",
                  status: "Resolved",
                  type: "incident",
                },
                {
                  date: "Jan 20, 2026",
                  title: "Database Optimization",
                  status: "Completed",
                  type: "maintenance",
                },
              ].map((incident, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between p-4 border border-blue-200 rounded hover:bg-blue-50 transition"
                >
                  <div>
                    <p className="font-medium text-blue-900">
                      {incident.title}
                    </p>
                    <p className="text-sm text-blue-600 mt-1">
                      {incident.date}
                    </p>
                  </div>
                  <Badge
                    className={
                      incident.status === "Completed" ||
                      incident.status === "Resolved"
                        ? "bg-emerald-500 text-white"
                        : "bg-amber-500 text-white"
                    }
                  >
                    {incident.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Employee Wellness Tab */}
        <TabsContent value="wellness" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <Heart className="w-10 h-10 text-rose-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Health Insurance
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Comprehensive medical coverage for employees and dependents
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Enrolled:</span>
                  <span className="font-semibold text-blue-900">
                    11,234 employees
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Coverage:</span>
                  <span className="font-semibold text-blue-900">
                    ₹5L - ₹10L
                  </span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                View Details
              </Button>
            </Card>

            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <Activity className="w-10 h-10 text-emerald-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Wellness Programs
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Fitness, mental health, and lifestyle improvement initiatives
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Active Programs:</span>
                  <span className="font-semibold text-blue-900">12</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Participation:</span>
                  <span className="font-semibold text-blue-900">64%</span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Enroll Now
              </Button>
            </Card>

            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <MessageSquare className="w-10 h-10 text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Mental Health Support
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Confidential counseling and mental wellness resources
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Counselors:</span>
                  <span className="font-semibold text-blue-900">
                    24/7 Available
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-blue-600">Sessions:</span>
                  <span className="font-semibold text-blue-900">
                    456 this month
                  </span>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Book Session
              </Button>
            </Card>
          </div>

          {/* Wellness Statistics */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-500" />
              Wellness Engagement Metrics
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  label: "Gym Membership",
                  value: "3,456",
                  change: "+12%",
                  icon: "💪",
                },
                {
                  label: "Yoga Classes",
                  value: "2,134",
                  change: "+8%",
                  icon: "🧘",
                },
                {
                  label: "Health Checkups",
                  value: "1,890",
                  change: "+15%",
                  icon: "🏥",
                },
                {
                  label: "Nutrition Counseling",
                  value: "987",
                  change: "+22%",
                  icon: "🥗",
                },
              ].map((metric, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-blue-50 rounded border border-blue-200"
                >
                  <div className="text-2xl mb-2">{metric.icon}</div>
                  <p className="text-sm text-blue-600 mb-1">{metric.label}</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {metric.value}
                  </p>
                  <p className="text-xs text-emerald-600 font-medium mt-1">
                    {metric.change} vs last month
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Support Center Tab */}
        <TabsContent value="support" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Contact Support */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <Phone className="w-10 h-10 text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Phone Support
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Speak with our support team
              </p>
              <div className="space-y-2 mb-4">
                <p className="text-sm text-blue-600">Toll-Free:</p>
                <p className="text-lg font-bold text-blue-900">1800-123-4567</p>
                <p className="text-xs text-blue-600">Available 24/7</p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Phone className="w-4 h-4 mr-2" />
                Call Now
              </Button>
            </Card>

            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <Mail className="w-10 h-10 text-emerald-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Email Support
              </h3>
              <p className="text-sm text-blue-700 mb-4">Send us your queries</p>
              <div className="space-y-2 mb-4">
                <p className="text-sm text-blue-600">Email:</p>
                <p className="text-sm font-semibold text-blue-900">
                  support@hrms.company.com
                </p>
                <p className="text-xs text-blue-600">Response within 4 hours</p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <Mail className="w-4 h-4 mr-2" />
                Send Email
              </Button>
            </Card>

            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <MessageSquare className="w-10 h-10 text-amber-500 mb-4" />
              <h3 className="text-lg font-semibold text-blue-900 mb-2">
                Live Chat
              </h3>
              <p className="text-sm text-blue-700 mb-4">
                Chat with support agent
              </p>
              <div className="space-y-2 mb-4">
                <p className="text-sm text-blue-600">Status:</p>
                <Badge className="bg-emerald-500 text-white">Online</Badge>
                <p className="text-xs text-blue-600 mt-2">
                  Avg. wait time: 2 mins
                </p>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                <MessageSquare className="w-4 h-4 mr-2" />
                Start Chat
              </Button>
            </Card>
          </div>

          {/* Support Tickets */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-blue-900 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Your Support Tickets
              </h3>
              <Button
                size="sm"
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Create New Ticket
              </Button>
            </div>
            <div className="space-y-3">
              {[
                {
                  id: "#TKT-1234",
                  subject: "Payroll calculation issue",
                  status: "In Progress",
                  priority: "High",
                  date: "Jan 29, 2026",
                },
                {
                  id: "#TKT-1233",
                  subject: "Unable to access attendance module",
                  status: "Open",
                  priority: "Medium",
                  date: "Jan 28, 2026",
                },
                {
                  id: "#TKT-1232",
                  subject: "Report generation error",
                  status: "Resolved",
                  priority: "Low",
                  date: "Jan 27, 2026",
                },
              ].map((ticket, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 border border-blue-200 rounded hover:bg-blue-50 transition"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-mono text-blue-600">
                        {ticket.id}
                      </span>
                      <Badge
                        className={
                          ticket.priority === "High"
                            ? "bg-rose-500 text-white"
                            : ticket.priority === "Medium"
                              ? "bg-amber-500 text-white"
                              : "bg-blue-500 text-white"
                        }
                      >
                        {ticket.priority}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={
                          ticket.status === "Resolved"
                            ? "border-emerald-500 text-emerald-600"
                            : ticket.status === "In Progress"
                              ? "border-blue-500 text-blue-600"
                              : "border-amber-500 text-amber-600"
                        }
                      >
                        {ticket.status}
                      </Badge>
                    </div>
                    <p className="text-sm font-medium text-blue-900">
                      {ticket.subject}
                    </p>
                    <p className="text-xs text-blue-600 mt-1">
                      Created: {ticket.date}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-blue-300 text-blue-700 hover:bg-blue-50"
                  >
                    View Details
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* FAQ Section */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {[
                {
                  q: "How do I reset my password?",
                  a: "Click on 'Forgot Password' on the login page and follow the instructions.",
                },
                {
                  q: "How can I update my personal information?",
                  a: "Go to Settings > Profile and edit your details.",
                },
                {
                  q: "Where can I view my payslips?",
                  a: "Navigate to Payroll > My Payslips to download your salary statements.",
                },
                {
                  q: "How do I apply for leave?",
                  a: "Go to Attendance > Leave Management and submit a leave request.",
                },
              ].map((faq, idx) => (
                <details
                  key={idx}
                  className="p-4 border border-blue-200 rounded hover:bg-blue-50"
                >
                  <summary className="font-medium text-blue-900 cursor-pointer">
                    {faq.q}
                  </summary>
                  <p className="text-sm text-blue-700 mt-2 pl-4">{faq.a}</p>
                </details>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Documentation */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-500" />
                Documentation
              </h3>
              <div className="space-y-3">
                {[
                  { title: "User Guide", size: "2.4 MB", type: "PDF" },
                  { title: "Admin Manual", size: "3.1 MB", type: "PDF" },
                  { title: "API Documentation", size: "1.8 MB", type: "PDF" },
                  { title: "Quick Start Guide", size: "890 KB", type: "PDF" },
                ].map((doc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-100 hover:bg-blue-100 transition"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="text-sm font-medium text-blue-900">
                          {doc.title}
                        </p>
                        <p className="text-xs text-blue-600">
                          {doc.type} • {doc.size}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Video Tutorials */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <ExternalLink className="w-5 h-5 text-emerald-500" />
                Video Tutorials
              </h3>
              <div className="space-y-3">
                {[
                  {
                    title: "Getting Started with HRMS",
                    duration: "5:30",
                    views: "12.3K",
                  },
                  {
                    title: "Managing Payroll",
                    duration: "8:45",
                    views: "8.7K",
                  },
                  {
                    title: "Attendance Tracking",
                    duration: "6:20",
                    views: "9.2K",
                  },
                  {
                    title: "Generating Reports",
                    duration: "7:15",
                    views: "6.5K",
                  },
                ].map((video, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-blue-50 rounded border border-blue-100 hover:bg-blue-100 transition"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-blue-200 rounded flex items-center justify-center">
                        <Clock className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-blue-900">
                          {video.title}
                        </p>
                        <p className="text-xs text-blue-600">
                          {video.duration} • {video.views} views
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-blue-600 hover:text-blue-700"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Training Schedule */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-500" />
              Upcoming Training Sessions
            </h3>
            <div className="space-y-3">
              {[
                {
                  title: "Advanced Payroll Management",
                  date: "Feb 5, 2026",
                  time: "10:00 AM - 12:00 PM",
                  seats: "15 available",
                },
                {
                  title: "Compliance & Audit Training",
                  date: "Feb 8, 2026",
                  time: "2:00 PM - 4:00 PM",
                  seats: "8 available",
                },
                {
                  title: "HR Analytics Workshop",
                  date: "Feb 12, 2026",
                  time: "11:00 AM - 1:00 PM",
                  seats: "20 available",
                },
              ].map((session, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-4 border border-blue-200 rounded hover:bg-blue-50 transition"
                >
                  <div>
                    <p className="font-medium text-blue-900">{session.title}</p>
                    <p className="text-sm text-blue-600 mt-1">
                      {session.date} • {session.time}
                    </p>
                    <p className="text-xs text-emerald-600 mt-1">
                      {session.seats}
                    </p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    Register
                  </Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Knowledge Base */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Knowledge Base Categories
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: "Getting Started", articles: 24, icon: "🚀" },
                { name: "Payroll", articles: 45, icon: "💰" },
                { name: "Attendance", articles: 32, icon: "📅" },
                { name: "Compliance", articles: 28, icon: "📋" },
                { name: "Reports", articles: 36, icon: "📊" },
                { name: "Troubleshooting", articles: 52, icon: "🔧" },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-blue-200 rounded hover:bg-blue-50 transition cursor-pointer"
                >
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <p className="font-medium text-blue-900">{category.name}</p>
                  <p className="text-sm text-blue-600 mt-1">
                    {category.articles} articles
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
