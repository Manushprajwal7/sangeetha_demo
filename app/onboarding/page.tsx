'use client'

import React, { useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { CheckCircle, Clock, AlertCircle, Plus } from 'lucide-react'
import { KPICard } from '@/components/kpi-card'

const onboardingMetrics = [
  {
    title: 'Avg Onboarding Time',
    value: '4.2 days',
    trend: { direction: 'down' as const, percentage: 0.5, label: 'vs target (5d)' },
    status: 'excellent' as const,
  },
  {
    title: 'Completion Rate',
    value: '94%',
    trend: { direction: 'up' as const, percentage: 3, label: 'MoM' },
    status: 'excellent' as const,
  },
  {
    title: 'Early Dropout Rate',
    value: '2.3%',
    trend: { direction: 'down' as const, percentage: 0.5, label: 'MoM' },
    status: 'good' as const,
  },
]

const onboardingData = [
  {
    name: 'Amit Patel',
    role: 'Sales Associate',
    store: 'Store #234 (Pune)',
    startDate: '25 Jan 2025',
    daysActive: 5,
    progress: 78,
    stages: [
      { name: 'Personal Information', progress: 100, status: 'completed' },
      { name: 'Bank Details', progress: 100, status: 'completed' },
      { name: 'Document Upload', progress: 100, status: 'completed' },
      { name: 'Background Verification', progress: 60, status: 'in-progress' },
      { name: 'IT Asset Allocation', progress: 0, status: 'pending' },
      { name: 'Training Completion', progress: 0, status: 'pending' },
    ],
  },
  {
    name: 'Sarah Khan',
    role: 'Store Manager',
    store: 'Store #456 (Delhi)',
    startDate: '22 Jan 2025',
    daysActive: 8,
    progress: 92,
    stages: [
      { name: 'Personal Information', progress: 100, status: 'completed' },
      { name: 'Bank Details', progress: 100, status: 'completed' },
      { name: 'Document Upload', progress: 100, status: 'completed' },
      { name: 'Background Verification', progress: 100, status: 'completed' },
      { name: 'IT Asset Allocation', progress: 100, status: 'completed' },
      { name: 'Training Completion', progress: 50, status: 'in-progress' },
    ],
  },
  {
    name: 'Rahul Mehta',
    role: 'Cashier',
    store: 'Store #789 (Bangalore)',
    startDate: '24 Jan 2025',
    daysActive: 6,
    progress: 65,
    stages: [
      { name: 'Personal Information', progress: 100, status: 'completed' },
      { name: 'Bank Details', progress: 100, status: 'completed' },
      { name: 'Document Upload', progress: 80, status: 'in-progress' },
      { name: 'Background Verification', progress: 0, status: 'pending' },
      { name: 'IT Asset Allocation', progress: 0, status: 'pending' },
      { name: 'Training Completion', progress: 0, status: 'pending' },
    ],
  },
  {
    name: 'Priya Sharma',
    role: 'Sales Associate',
    store: 'Store #123 (Mumbai)',
    startDate: '20 Jan 2025',
    daysActive: 10,
    progress: 100,
    stages: [
      { name: 'Personal Information', progress: 100, status: 'completed' },
      { name: 'Bank Details', progress: 100, status: 'completed' },
      { name: 'Document Upload', progress: 100, status: 'completed' },
      { name: 'Background Verification', progress: 100, status: 'completed' },
      { name: 'IT Asset Allocation', progress: 100, status: 'completed' },
      { name: 'Training Completion', progress: 100, status: 'completed' },
    ],
  },
]

const upcomingOnboardings = [
  { date: '3 Feb', name: 'Sarah Khan', role: 'Store Manager', location: 'Bangalore' },
  { date: '5 Feb', name: 'Rahul Mehta', role: 'Cashier', location: 'Delhi' },
  { date: '6 Feb', name: 'Priya Sharma', role: 'Sales Associate', location: 'Mumbai' },
]

const completionByStage = [
  { stage: 'Personal Info', completion: 95 },
  { stage: 'Bank Details', completion: 93 },
  { stage: 'Documents', completion: 88 },
  { stage: 'Background Check', completion: 72 },
  { stage: 'IT Assets', completion: 65 },
  { stage: 'Training', completion: 58 },
]

const timePerStage = [
  { stage: 'Personal Info', hours: 0.5 },
  { stage: 'Bank Details', hours: 1.2 },
  { stage: 'Documents', hours: 2.4 },
  { stage: 'Background Check', hours: 48 },
  { stage: 'IT Assets', hours: 4 },
  { stage: 'Training', hours: 14 },
]

export default function OnboardingPage() {
  const [selectedEmployee, setSelectedEmployee] = useState<(typeof onboardingData)[0] | null>(null)

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Employee Onboarding</h1>
          <p className="text-gray-600">Lifecycle Management & Progress Tracking</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          New Onboarding
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="inprogress" className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="inprogress">In Progress (34)</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>

        {/* In Progress Tab */}
        <TabsContent value="inprogress" className="space-y-6">
          <div className="grid gap-6">
            {onboardingData.map((employee) => (
              <Card key={employee.name} className="border-border bg-white p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start mb-6">
                  <div>
                    <h3 className="font-semibold text-black text-lg mb-1">{employee.name}</h3>
                    <p className="text-sm text-gray-600">{employee.role}</p>
                    <p className="text-xs text-gray-500 mt-1">{employee.store}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs mb-1">Start Date</p>
                    <p className="text-black font-medium">{employee.startDate}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs mb-1">Days Active</p>
                    <p className="text-black font-medium">{employee.daysActive}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-600 text-xs mb-2">Overall Progress</p>
                    <div className="flex items-center gap-2">
                      <Progress value={employee.progress} className="flex-1" />
                      <span className="text-black font-semibold text-sm min-w-fit">
                        {employee.progress}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checklist */}
                <div className="space-y-2 mb-6">
                  {employee.stages.map((stage) => (
                    <div key={stage.name} className="border-l-2 border-blue-200 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          {stage.status === 'completed' && (
                            <CheckCircle size={16} className="text-emerald-500" />
                          )}
                          {stage.status === 'in-progress' && (
                            <Clock size={16} className="text-amber-500" />
                          )}
                          {stage.status === 'pending' && (
                            <AlertCircle size={16} className="text-gray-500" />
                          )}
                          <span className="text-sm font-medium text-black">{stage.name}</span>
                        </div>
                        <span className="text-xs text-gray-600">{stage.progress}%</span>
                      </div>
                      {stage.progress > 0 && (
                        <Progress value={stage.progress} className="h-1.5" />
                      )}
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-blue-200">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => setSelectedEmployee(employee)}
                  >
                    View Profile
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Send Reminder
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Mark Task Complete
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Completed Tab */}
        <TabsContent value="completed">
          <Card className="p-6 border-border bg-white">
            <p className="text-gray-600 mb-4">Completed Onboardings This Month</p>
            <div className="space-y-3">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-4 p-3 bg-blue-100/30 rounded-lg">
                  <CheckCircle size={20} className="text-emerald-500" />
                  <div className="flex-1">
                    <p className="font-medium text-black">Employee Name {i + 1}</p>
                    <p className="text-xs text-gray-600">Completed in 4.2 days</p>
                  </div>
                  <p className="text-xs text-gray-500">3 days ago</p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Upcoming Tab */}
        <TabsContent value="upcoming">
          <Card className="p-6 border-border bg-white">
            <div className="space-y-4">
              {upcomingOnboardings.map((item, idx) => (
                <div key={idx} className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50 transition">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-black">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.role}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.location}</p>
                    </div>
                    <Badge className="bg-blue-600">{item.date}</Badge>
                  </div>
                  <Button variant="ghost" size="sm" className="text-xs mt-3">
                    Schedule Tasks
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {onboardingMetrics.map((metric) => (
              <KPICard
                key={metric.title}
                title={metric.title}
                value={metric.value}
                trend={metric.trend}
                status={metric.status}
              />
            ))}
          </div>

          {/* Completion by Stage */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">
              Onboarding Completion by Stage
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={completionByStage}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="stage" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="completion" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Time Spent per Stage */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Time Spent per Stage</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={timePerStage}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="stage" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="hours" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Bottleneck Analysis */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Bottleneck Analysis</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-amber-500 pl-4 py-2">
                <p className="font-medium text-black">Background Verification</p>
                <p className="text-sm text-gray-600">
                  Avg: 48 hours | Completion: 72% | Impact: High
                </p>
              </div>
              <div className="border-l-4 border-amber-500 pl-4 py-2">
                <p className="font-medium text-black">Training Completion</p>
                <p className="text-sm text-gray-600">
                  Avg: 14 hours | Completion: 58% | Impact: High
                </p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="font-medium text-black">IT Asset Allocation</p>
                <p className="text-sm text-gray-600">
                  Avg: 4 hours | Completion: 65% | Impact: Medium
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Templates Tab */}
        <TabsContent value="templates" className="space-y-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-black">Onboarding Templates</h2>
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Plus size={18} />
              Create Template
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Sales Associate', tasks: 6, active: true, usage: 127 },
              { name: 'Store Manager', tasks: 8, active: true, usage: 34 },
              { name: 'Cashier', tasks: 5, active: true, usage: 89 },
              { name: 'Assistant Manager', tasks: 7, active: true, usage: 23 },
              { name: 'Operations Manager', tasks: 9, active: false, usage: 12 },
              { name: 'HR Coordinator', tasks: 10, active: true, usage: 8 },
            ].map((template, idx) => (
              <Card key={idx} className="border-border bg-white p-6 hover:border-blue-300 transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-black">{template.name}</h3>
                    <p className="text-xs text-gray-600 mt-1">{template.tasks} tasks</p>
                  </div>
                  {template.active && (
                    <Badge className="bg-emerald-600/20 border-emerald-500 text-emerald-400">Active</Badge>
                  )}
                </div>

                <div className="mb-4 p-3 bg-blue-100/30 rounded">
                  <p className="text-gray-600 text-xs">Used by</p>
                  <p className="text-black font-semibold text-lg">{template.usage}</p>
                  <p className="text-gray-600 text-xs">employees</p>
                </div>

                <div className="space-y-2">
                  {['Personal Info', 'Bank Details', 'Documents', 'Verification'].slice(0, 3).map((task, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                      {task}
                    </div>
                  ))}
                </div>

                <div className="border-t border-blue-200 pt-3 mt-4 flex gap-2">
                  <Button variant="ghost" size="sm" className="text-xs flex-1">Edit</Button>
                  <Button variant="ghost" size="sm" className="text-xs flex-1">Duplicate</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Employee Detail Modal */}
      {selectedEmployee && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl border-border bg-white">
            <div className="flex items-center justify-between p-6 border-b border-blue-200">
              <h2 className="text-xl font-bold text-black">{selectedEmployee.name}</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedEmployee(null)}
              >
                ✕
              </Button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-600 text-sm">Role</p>
                  <p className="text-black font-medium">{selectedEmployee.role}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Store</p>
                  <p className="text-black font-medium">{selectedEmployee.store}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Start Date</p>
                  <p className="text-black font-medium">{selectedEmployee.startDate}</p>
                </div>
                <div>
                  <p className="text-gray-600 text-sm">Days Active</p>
                  <p className="text-black font-medium">{selectedEmployee.daysActive}</p>
                </div>
              </div>
              <div className="border-t border-blue-200 pt-4">
                <h3 className="font-semibold text-black mb-4">Detailed Progress</h3>
                <div className="space-y-3">
                  {selectedEmployee.stages.map((stage) => (
                    <div key={stage.name}>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-700">{stage.name}</span>
                        <span className="text-xs text-gray-600">{stage.progress}%</span>
                      </div>
                      <Progress value={stage.progress} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
