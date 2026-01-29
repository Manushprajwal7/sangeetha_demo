"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  BookOpen,
  Video,
  MessageSquare,
  Phone,
  Mail,
  FileText,
  Download,
  ExternalLink,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  Users,
  Clock,
  Star,
  ThumbsUp,
  AlertCircle,
} from "lucide-react";

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6 p-6">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold text-blue-900 mb-2">Help Center</h1>
        <p className="text-base text-blue-700">
          Find answers, tutorials, and support resources
        </p>
      </div>

      {/* Search Bar */}
      <Card className="p-6 border-blue-200 bg-white shadow-sm">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-blue-600 w-5 h-5" />
          <Input
            type="search"
            placeholder="Search for help articles, tutorials, or FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 h-12 text-base border-blue-200"
          />
        </div>
        <div className="flex gap-2 mt-4 flex-wrap">
          <span className="text-sm text-blue-600">Popular searches:</span>
          {["Payroll", "Attendance", "Leave Management", "Reports"].map(
            (term) => (
              <Button
                key={term}
                variant="outline"
                size="sm"
                className="text-xs border-blue-300 text-blue-700 hover:bg-blue-50"
                onClick={() => setSearchQuery(term)}
              >
                {term}
              </Button>
            ),
          )}
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <BookOpen className="w-10 h-10 text-blue-500 mb-4" />
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Documentation
          </h3>
          <p className="text-sm text-blue-700 mb-4">
            Browse comprehensive guides and manuals
          </p>
          <Button
            variant="ghost"
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            Explore <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <Video className="w-10 h-10 text-emerald-500 mb-4" />
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Video Tutorials
          </h3>
          <p className="text-sm text-blue-700 mb-4">
            Watch step-by-step video guides
          </p>
          <Button
            variant="ghost"
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            Watch Now <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <MessageSquare className="w-10 h-10 text-amber-500 mb-4" />
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Community Forum
          </h3>
          <p className="text-sm text-blue-700 mb-4">Connect with other users</p>
          <Button
            variant="ghost"
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            Join Forum <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Card>

        <Card className="p-6 border-blue-200 bg-white shadow-sm hover:shadow-md transition-shadow cursor-pointer">
          <Phone className="w-10 h-10 text-rose-500 mb-4" />
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            Contact Support
          </h3>
          <p className="text-sm text-blue-700 mb-4">Get help from our team</p>
          <Button
            variant="ghost"
            className="text-blue-600 hover:text-blue-700 p-0"
          >
            Get Help <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="getting-started" className="space-y-6">
        <TabsList className="bg-blue-50 border border-blue-200">
          <TabsTrigger
            value="getting-started"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Getting Started
          </TabsTrigger>
          <TabsTrigger
            value="guides"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            User Guides
          </TabsTrigger>
          <TabsTrigger
            value="faq"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            FAQ
          </TabsTrigger>
          <TabsTrigger
            value="tutorials"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Tutorials
          </TabsTrigger>
          <TabsTrigger
            value="troubleshooting"
            className="data-[state=active]:bg-blue-600 data-[state=active]:text-white"
          >
            Troubleshooting
          </TabsTrigger>
        </TabsList>

        {/* Getting Started Tab */}
        <TabsContent value="getting-started" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-amber-500" />
              Quick Start Guide
            </h3>
            <div className="space-y-4">
              {[
                {
                  step: "1",
                  title: "Set Up Your Profile",
                  description:
                    "Complete your personal information and preferences",
                  time: "5 mins",
                },
                {
                  step: "2",
                  title: "Explore the Dashboard",
                  description:
                    "Familiarize yourself with key metrics and navigation",
                  time: "10 mins",
                },
                {
                  step: "3",
                  title: "Configure Your Team",
                  description: "Add team members and assign roles",
                  time: "15 mins",
                },
                {
                  step: "4",
                  title: "Run Your First Payroll",
                  description: "Process payroll for your organization",
                  time: "20 mins",
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition cursor-pointer"
                >
                  <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    {item.step}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-blue-900 mb-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-blue-700">{item.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      <span className="text-xs text-blue-600">{item.time}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              ))}
            </div>
          </Card>

          {/* Essential Features */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Essential Features
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { icon: "👥", title: "Employee Management", articles: 12 },
                { icon: "💰", title: "Payroll Processing", articles: 18 },
                { icon: "📅", title: "Attendance Tracking", articles: 15 },
                { icon: "📊", title: "Reports & Analytics", articles: 10 },
                { icon: "📋", title: "Leave Management", articles: 8 },
                { icon: "🔒", title: "Security & Compliance", articles: 14 },
              ].map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-center gap-3 p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition cursor-pointer"
                >
                  <span className="text-3xl">{feature.icon}</span>
                  <div className="flex-1">
                    <h4 className="font-medium text-blue-900">
                      {feature.title}
                    </h4>
                    <p className="text-xs text-blue-600">
                      {feature.articles} articles
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-blue-600" />
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* User Guides Tab */}
        <TabsContent value="guides" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Admin Guides */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-500" />
                Administrator Guides
              </h3>
              <div className="space-y-3">
                {[
                  {
                    title: "System Configuration",
                    pages: 24,
                    updated: "2 days ago",
                  },
                  {
                    title: "User Management",
                    pages: 18,
                    updated: "1 week ago",
                  },
                  {
                    title: "Role & Permissions",
                    pages: 15,
                    updated: "3 days ago",
                  },
                  {
                    title: "Data Import/Export",
                    pages: 12,
                    updated: "5 days ago",
                  },
                  {
                    title: "Integration Setup",
                    pages: 20,
                    updated: "1 week ago",
                  },
                ].map((guide, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 border border-blue-200 rounded hover:bg-blue-50 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900 text-sm">
                          {guide.title}
                        </p>
                        <p className="text-xs text-blue-600">
                          {guide.pages} pages • Updated {guide.updated}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>

            {/* User Guides */}
            <Card className="p-6 border-blue-200 bg-white shadow-sm">
              <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-500" />
                Employee Guides
              </h3>
              <div className="space-y-3">
                {[
                  { title: "Getting Started", pages: 8, updated: "1 day ago" },
                  {
                    title: "Attendance & Leave",
                    pages: 12,
                    updated: "3 days ago",
                  },
                  {
                    title: "Payroll & Benefits",
                    pages: 16,
                    updated: "2 days ago",
                  },
                  {
                    title: "Profile Management",
                    pages: 6,
                    updated: "1 week ago",
                  },
                  {
                    title: "Self-Service Portal",
                    pages: 10,
                    updated: "4 days ago",
                  },
                ].map((guide, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 border border-blue-200 rounded hover:bg-blue-50 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-emerald-600" />
                      <div>
                        <p className="font-medium text-blue-900 text-sm">
                          {guide.title}
                        </p>
                        <p className="text-xs text-blue-600">
                          {guide.pages} pages • Updated {guide.updated}
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-blue-600">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Module-Specific Guides */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              Module-Specific Guides
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { module: "Recruitment", icon: "🎯", guides: 8 },
                { module: "Onboarding", icon: "👋", guides: 6 },
                { module: "Performance", icon: "📈", guides: 10 },
                { module: "Training", icon: "🎓", guides: 7 },
                { module: "Compliance", icon: "✅", guides: 12 },
                { module: "Analytics", icon: "📊", guides: 9 },
              ].map((item) => (
                <div
                  key={item.module}
                  className="p-4 border border-blue-200 rounded-lg hover:bg-blue-50 transition cursor-pointer"
                >
                  <span className="text-3xl mb-2 block">{item.icon}</span>
                  <h4 className="font-semibold text-blue-900 mb-1">
                    {item.module}
                  </h4>
                  <p className="text-sm text-blue-600">
                    {item.guides} guides available
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* FAQ Tab */}
        <TabsContent value="faq" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-blue-500" />
              Frequently Asked Questions
            </h3>
            <div className="space-y-3">
              {[
                {
                  category: "Account & Login",
                  questions: [
                    {
                      q: "How do I reset my password?",
                      a: "Click 'Forgot Password' on the login page, enter your email, and follow the instructions sent to your inbox.",
                    },
                    {
                      q: "Can I change my username?",
                      a: "Usernames are typically set by your administrator. Contact your HR department to request a username change.",
                    },
                    {
                      q: "Why can't I log in?",
                      a: "Ensure your credentials are correct. If you've forgotten your password, use the reset option. Contact support if issues persist.",
                    },
                  ],
                },
                {
                  category: "Payroll",
                  questions: [
                    {
                      q: "When will I receive my salary?",
                      a: "Salaries are typically processed on the last working day of the month. Check with your HR for specific dates.",
                    },
                    {
                      q: "How do I download my payslip?",
                      a: "Navigate to Payroll > My Payslips and click the download icon next to the desired month.",
                    },
                    {
                      q: "What deductions are shown on my payslip?",
                      a: "Your payslip shows tax deductions, insurance premiums, provident fund, and any other applicable deductions.",
                    },
                  ],
                },
                {
                  category: "Attendance & Leave",
                  questions: [
                    {
                      q: "How do I apply for leave?",
                      a: "Go to Attendance > Leave Management, click 'Apply Leave', select dates and type, then submit for approval.",
                    },
                    {
                      q: "Can I cancel a leave request?",
                      a: "Yes, you can cancel pending leave requests from the Leave Management section before they're approved.",
                    },
                    {
                      q: "How do I check my leave balance?",
                      a: "Your leave balance is displayed on the Attendance dashboard and in the Leave Management section.",
                    },
                  ],
                },
                {
                  category: "Reports",
                  questions: [
                    {
                      q: "How do I generate a custom report?",
                      a: "Navigate to Reports > Custom Reports, select your parameters, and click 'Generate Report'.",
                    },
                    {
                      q: "Can I schedule automated reports?",
                      a: "Yes, use the 'Schedule Report' option to set up automated report generation and delivery.",
                    },
                    {
                      q: "What export formats are available?",
                      a: "Reports can be exported in PDF, Excel (XLSX), and CSV formats.",
                    },
                  ],
                },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="border border-blue-200 rounded-lg overflow-hidden"
                >
                  <div className="bg-blue-50 p-4 border-b border-blue-200">
                    <h4 className="font-semibold text-blue-900">
                      {category.category}
                    </h4>
                  </div>
                  <div className="p-4 space-y-3">
                    {category.questions.map((faq, qIdx) => (
                      <details key={qIdx} className="group">
                        <summary className="font-medium text-blue-900 cursor-pointer hover:text-blue-700 flex items-start gap-2">
                          <ChevronRight className="w-5 h-5 mt-0.5 group-open:rotate-90 transition-transform" />
                          {faq.q}
                        </summary>
                        <p className="text-sm text-blue-700 mt-2 ml-7">
                          {faq.a}
                        </p>
                      </details>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Still Need Help */}
          <Card className="p-6 border-blue-200 bg-blue-50 shadow-sm">
            <div className="text-center">
              <MessageSquare className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Still need help?
              </h3>
              <p className="text-blue-700 mb-4">
                Can't find what you're looking for? Our support team is here to
                help.
              </p>
              <div className="flex gap-3 justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Start Live Chat
                </Button>
                <Button
                  variant="outline"
                  className="border-blue-300 text-blue-700 hover:bg-blue-100"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Tutorials Tab */}
        <TabsContent value="tutorials" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Getting Started with HRMS",
                duration: "5:30",
                views: "12.3K",
                rating: 4.8,
                thumbnail: "🚀",
                level: "Beginner",
              },
              {
                title: "Processing Monthly Payroll",
                duration: "12:45",
                views: "8.7K",
                rating: 4.9,
                thumbnail: "💰",
                level: "Intermediate",
              },
              {
                title: "Setting Up Attendance Rules",
                duration: "8:20",
                views: "9.2K",
                rating: 4.7,
                thumbnail: "📅",
                level: "Intermediate",
              },
              {
                title: "Generating Custom Reports",
                duration: "10:15",
                views: "6.5K",
                rating: 4.6,
                thumbnail: "📊",
                level: "Advanced",
              },
              {
                title: "Managing Leave Policies",
                duration: "7:40",
                views: "7.8K",
                rating: 4.8,
                thumbnail: "🏖️",
                level: "Beginner",
              },
              {
                title: "Compliance & Audit Setup",
                duration: "15:30",
                views: "5.2K",
                rating: 4.9,
                thumbnail: "✅",
                level: "Advanced",
              },
            ].map((video, idx) => (
              <Card
                key={idx}
                className="p-0 border-blue-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <div className="bg-blue-100 h-40 flex items-center justify-center text-6xl">
                  {video.thumbnail}
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-blue-100 text-blue-700 text-xs">
                      {video.level}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-medium text-blue-900">
                        {video.rating}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-semibold text-blue-900 mb-2">
                    {video.title}
                  </h4>
                  <div className="flex items-center justify-between text-sm text-blue-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{video.duration}</span>
                    </div>
                    <span>{video.views} views</span>
                  </div>
                  <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white">
                    <Video className="w-4 h-4 mr-2" />
                    Watch Tutorial
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          {/* Learning Paths */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 mb-4">
              Learning Paths
            </h3>
            <div className="space-y-4">
              {[
                {
                  title: "HR Administrator Certification",
                  courses: 8,
                  duration: "6 hours",
                  level: "Intermediate",
                  progress: 45,
                },
                {
                  title: "Payroll Specialist Track",
                  courses: 6,
                  duration: "4 hours",
                  level: "Advanced",
                  progress: 20,
                },
                {
                  title: "Employee Self-Service Basics",
                  courses: 4,
                  duration: "2 hours",
                  level: "Beginner",
                  progress: 75,
                },
              ].map((path, idx) => (
                <div
                  key={idx}
                  className="p-4 border border-blue-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-blue-900 mb-1">
                        {path.title}
                      </h4>
                      <div className="flex items-center gap-4 text-sm text-blue-600">
                        <span>{path.courses} courses</span>
                        <span>•</span>
                        <span>{path.duration}</span>
                        <span>•</span>
                        <Badge className="bg-blue-100 text-blue-700 text-xs">
                          {path.level}
                        </Badge>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="border-blue-300 text-blue-700"
                    >
                      Continue
                    </Button>
                  </div>
                  <div className="w-full bg-blue-100 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all"
                      style={{ width: `${path.progress}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-blue-600 mt-1">
                    {path.progress}% complete
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Troubleshooting Tab */}
        <TabsContent value="troubleshooting" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-xl font-semibold text-blue-900 mb-4 flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-amber-500" />
              Common Issues & Solutions
            </h3>
            <div className="space-y-4">
              {[
                {
                  issue: "Login Issues",
                  problems: [
                    {
                      problem: "Forgot password",
                      solution:
                        "Use the 'Forgot Password' link on the login page. Enter your email to receive reset instructions.",
                      helpful: 234,
                    },
                    {
                      problem: "Account locked after multiple failed attempts",
                      solution:
                        "Wait 30 minutes for automatic unlock or contact your administrator for immediate assistance.",
                      helpful: 189,
                    },
                    {
                      problem: "Two-factor authentication not working",
                      solution:
                        "Ensure your device time is synchronized. Try regenerating the code or use backup codes.",
                      helpful: 156,
                    },
                  ],
                },
                {
                  issue: "Payroll Problems",
                  problems: [
                    {
                      problem: "Payslip not showing correct amount",
                      solution:
                        "Check for recent changes in tax settings or deductions. Contact payroll department if discrepancies persist.",
                      helpful: 298,
                    },
                    {
                      problem: "Unable to download payslip",
                      solution:
                        "Clear browser cache and try again. Ensure pop-ups are enabled. Try a different browser if issue continues.",
                      helpful: 167,
                    },
                  ],
                },
                {
                  issue: "Attendance & Leave",
                  problems: [
                    {
                      problem: "Punch-in/out not recording",
                      solution:
                        "Check your internet connection. Ensure location services are enabled. Try refreshing the page.",
                      helpful: 312,
                    },
                    {
                      problem: "Leave request stuck in pending",
                      solution:
                        "Check with your manager for approval status. Requests typically process within 24-48 hours.",
                      helpful: 245,
                    },
                  ],
                },
                {
                  issue: "Reports & Data",
                  problems: [
                    {
                      problem: "Report generation taking too long",
                      solution:
                        "Large reports may take time. Try narrowing date ranges or filtering data. Schedule reports for off-peak hours.",
                      helpful: 178,
                    },
                    {
                      problem: "Export file corrupted or won't open",
                      solution:
                        "Try a different export format (PDF, Excel, CSV). Ensure you have appropriate software to open the file.",
                      helpful: 134,
                    },
                  ],
                },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="border border-blue-200 rounded-lg overflow-hidden"
                >
                  <div className="bg-blue-50 p-4 border-b border-blue-200">
                    <h4 className="font-semibold text-blue-900">
                      {category.issue}
                    </h4>
                  </div>
                  <div className="p-4 space-y-4">
                    {category.problems.map((item, pIdx) => (
                      <div
                        key={pIdx}
                        className="pb-4 border-b border-blue-100 last:border-0 last:pb-0"
                      >
                        <h5 className="font-medium text-blue-900 mb-2">
                          Problem: {item.problem}
                        </h5>
                        <div className="bg-emerald-50 border border-emerald-200 rounded p-3 mb-2">
                          <p className="text-sm text-emerald-900">
                            <strong>Solution:</strong> {item.solution}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-blue-600">
                          <ThumbsUp className="w-4 h-4" />
                          <span>{item.helpful} people found this helpful</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* System Status */}
          <Card className="p-6 border-blue-200 bg-white shadow-sm">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              System Status
            </h3>
            <div className="space-y-3">
              {[
                {
                  service: "Authentication Service",
                  status: "Operational",
                  uptime: "100%",
                },
                {
                  service: "Payroll Processing",
                  status: "Operational",
                  uptime: "99.9%",
                },
                {
                  service: "Attendance Tracking",
                  status: "Operational",
                  uptime: "99.8%",
                },
                {
                  service: "Report Generation",
                  status: "Operational",
                  uptime: "99.5%",
                },
              ].map((service, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 bg-blue-50 rounded"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                    <span className="font-medium text-blue-900">
                      {service.service}
                    </span>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-emerald-500 text-white">
                      {service.status}
                    </Badge>
                    <p className="text-xs text-blue-600 mt-1">
                      {service.uptime} uptime
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-blue-300 text-blue-700 hover:bg-blue-50"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              View Full Status Page
            </Button>
          </Card>

          {/* Contact Support */}
          <Card className="p-6 border-blue-200 bg-amber-50 shadow-sm">
            <div className="text-center">
              <Phone className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-blue-900 mb-2">
                Need Immediate Assistance?
              </h3>
              <p className="text-blue-700 mb-4">
                Our technical support team is available 24/7
              </p>
              <div className="flex gap-3 justify-center flex-wrap">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  <Phone className="w-4 h-4 mr-2" />
                  Call: 1800-123-4567
                </Button>
                <Button
                  variant="outline"
                  className="border-blue-300 text-blue-700 hover:bg-blue-100"
                >
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Live Chat
                </Button>
                <Button
                  variant="outline"
                  className="border-blue-300 text-blue-700 hover:bg-blue-100"
                >
                  <Mail className="w-4 h-4 mr-2" />
                  Email Support
                </Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
