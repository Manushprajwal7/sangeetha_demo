'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Filter, Clock, CheckCircle, XCircle, AlertCircle, BarChart3 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { KPICard } from '@/components/kpi-card'

const requisitions = [
  {
    id: 'REQ-2025-0234',
    store: 'Store #123 - Mumbai',
    position: 'Sales Associate (2 positions)',
    priority: 'CRITICAL',
    requested: '20 Jan 2025',
    approvalFlow: [
      { stage: 'Store Manager', status: 'approved', approvedBy: 'Rajesh Kumar', date: '21 Jan, 10:30 AM' },
      { stage: 'Regional Manager', status: 'approved', approvedBy: 'Suresh Menon', date: '22 Jan, 3:45 PM' },
      { stage: 'HR Manager', status: 'pending', approvedBy: null, date: null, slaRemaining: '18 hours' },
      { stage: 'CFO', status: 'awaiting', approvedBy: null, date: null, slaRemaining: null },
    ],
  },
  {
    id: 'REQ-2025-0235',
    store: 'Store #456 - Delhi',
    position: 'Store Manager (1 position)',
    priority: 'HIGH',
    requested: '19 Jan 2025',
    approvalFlow: [
      { stage: 'Store Manager', status: 'approved', approvedBy: 'Rajesh Kumar', date: '20 Jan, 9:00 AM' },
      { stage: 'Regional Manager', status: 'approved', approvedBy: 'Suresh Menon', date: '21 Jan, 2:30 PM' },
      { stage: 'HR Manager', status: 'approved', approvedBy: 'Priya Desai', date: '22 Jan, 11:00 AM' },
      { stage: 'CFO', status: 'pending', approvedBy: null, date: null, slaRemaining: '5 days' },
    ],
  },
  {
    id: 'REQ-2025-0236',
    store: 'Store #789 - Bangalore',
    position: 'Cashier (3 positions)',
    priority: 'NORMAL',
    requested: '18 Jan 2025',
    approvalFlow: [
      { stage: 'Store Manager', status: 'approved', approvedBy: 'Rajesh Kumar', date: '19 Jan, 8:30 AM' },
      { stage: 'Regional Manager', status: 'pending', approvedBy: null, date: null, slaRemaining: '2 days' },
      { stage: 'HR Manager', status: 'awaiting', approvedBy: null, date: null, slaRemaining: null },
      { stage: 'CFO', status: 'awaiting', approvedBy: null, date: null, slaRemaining: null },
    ],
  },
  {
    id: 'REQ-2025-0237',
    store: 'Store #234 - Pune',
    position: 'Assistant Manager (1 position)',
    priority: 'HIGH',
    requested: '17 Jan 2025',
    approvalFlow: [
      { stage: 'Store Manager', status: 'approved', approvedBy: 'Rajesh Kumar', date: '18 Jan, 10:00 AM' },
      { stage: 'Regional Manager', status: 'rejected', approvedBy: 'Suresh Menon', date: '19 Jan, 1:45 PM' },
      { stage: 'HR Manager', status: 'awaiting', approvedBy: null, date: null, slaRemaining: null },
      { stage: 'CFO', status: 'awaiting', approvedBy: null, date: null, slaRemaining: null },
    ],
  },
]

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'approved':
      return <CheckCircle size={18} className="text-emerald-500" />
    case 'pending':
      return <Clock size={18} className="text-amber-500" />
    case 'rejected':
      return <XCircle size={18} className="text-rose-500" />
    default:
      return <AlertCircle size={18} className="text-gray-600" />
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'CRITICAL':
      return 'bg-rose-600'
    case 'HIGH':
      return 'bg-amber-600'
    default:
      return 'bg-blue-600'
  }
}

export default function RequisitionPage() {
  const [selectedRequisition, setSelectedRequisition] = useState<(typeof requisitions)[0] | null>(
    null
  )
  const [statusFilter, setStatusFilter] = useState('all')
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Manpower Requisitions</h1>
          <p className="text-gray-600">Approval Workflow & SLA Monitoring</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          New Requisition
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="dashboard">Requisitions</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* Filters */}
          <div className="flex gap-3 flex-wrap">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priorities</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex-1 max-w-xs">
              <Input placeholder="Search requisitions..." className="bg-blue-50 border-blue-200" />
            </div>
            <Button variant="outline" size="icon" className="border-blue-200 bg-transparent">
              <Filter size={18} />
            </Button>
          </div>

          {/* Requisitions List */}
          <div className="space-y-4">
            {requisitions.map((req) => (
              <Card key={req.id} className="border-border bg-white p-6 hover:border-blue-300 transition">
                <div className="grid grid-cols-1 md:grid-cols-6 gap-4 items-start">
                  {/* Requisition Info */}
                  <div className="md:col-span-3">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="flex-1">
                        <p className="font-semibold text-black">{req.id}</p>
                        <p className="text-sm text-gray-600">{req.store}</p>
                      </div>
                      <Badge className={`${getPriorityColor(req.priority)} text-black`}>
                        {req.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-black/80 mb-2">{req.position}</p>
                    <p className="text-xs text-gray-600">Requested: {req.requested}</p>
                  </div>

                  {/* Approval Timeline */}
                  <div className="md:col-span-3">
                    <div className="space-y-2">
                      {req.approvalFlow.map((stage, idx) => (
                        <div key={stage.stage} className="flex items-center gap-2">
                          {getStatusIcon(stage.status)}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-medium text-black/80">{stage.stage}</span>
                              {stage.slaRemaining && (
                                <span className="text-xs text-amber-400">SLA: {stage.slaRemaining}</span>
                              )}
                            </div>
                            {stage.status === 'approved' && stage.approvedBy && (
                              <p className="text-xs text-gray-600">
                                Approved by {stage.approvedBy} on {stage.date}
                              </p>
                            )}
                            {stage.status === 'pending' && (
                              <p className="text-xs text-amber-600">In Review</p>
                            )}
                            {stage.status === 'rejected' && (
                              <p className="text-xs text-rose-600">Rejected</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-4 pt-4 border-t border-blue-200 flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                    onClick={() => setSelectedRequisition(req)}
                  >
                    View Full Details
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Nudge Approver
                  </Button>
                  <Button variant="ghost" size="sm" className="text-xs">
                    Add Comment
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <KPICard title="Total Requisitions" value={requisitions.length} trend={{ direction: 'up', percentage: 15, label: 'MoM' }} status="good" />
            <KPICard title="Avg Approval Time" value="3.2 days" trend={{ direction: 'down', percentage: 8, label: 'vs target' }} status="excellent" />
            <KPICard title="SLA Compliance" value="94%" trend={{ direction: 'up', percentage: 2, label: 'MoM' }} status="good" />
            <KPICard title="Pending Approvals" value="12" trend={{ direction: 'down', percentage: 25, label: 'from peak' }} status="warning" />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 border-border bg-white">
              <h3 className="text-lg font-semibold text-black mb-6">Requisitions by Status</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={[
                  { stage: 'Pending', count: 8 },
                  { stage: 'Approved', count: 18 },
                  { stage: 'Rejected', count: 3 },
                  { stage: 'Completed', count: 45 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="stage" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                  <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </Card>

            <Card className="p-6 border-border bg-white">
              <h3 className="text-lg font-semibold text-black mb-6">Approval Flow Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Store Manager', value: 35 },
                      { name: 'Regional Manager', value: 25 },
                      { name: 'HR Manager', value: 20 },
                      { name: 'CFO', value: 20 },
                    ]}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    <Cell fill="#3b82f6" />
                    <Cell fill="#10b981" />
                    <Cell fill="#f59e0b" />
                    <Cell fill="#ef4444" />
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                </PieChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* SLA Metrics */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">SLA Performance by Approver</h3>
            <div className="space-y-4">
              {[
                { approver: 'Store Manager', avgTime: '0.5 days', slaCompl: '100%' },
                { approver: 'Regional Manager', avgTime: '1.2 days', slaCompl: '95%' },
                { approver: 'HR Manager', avgTime: '1.8 days', slaCompl: '88%' },
                { approver: 'CFO', avgTime: '2.5 days', slaCompl: '82%' },
              ].map((item) => (
                <div key={item.approver} className="border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-black">{item.approver}</p>
                    <p className="text-sm text-gray-600">Average Time: {item.avgTime}</p>
                  </div>
                  <Badge variant="outline" className={item.slaCompl === '100%' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' : 'bg-amber-600/20 border-amber-500 text-amber-400'}>
                    {item.slaCompl}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Detail Modal */}
      {selectedRequisition && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl max-h-[80vh] overflow-y-auto border-border bg-white">
            <div className="sticky top-0 flex items-center justify-between p-6 border-b border-border bg-white">
              <h2 className="text-xl font-bold text-black">
                Requisition Details - {selectedRequisition.id}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedRequisition(null)}
              >
                ✕
              </Button>
            </div>

            <Tabs defaultValue="overview" className="p-6">
              <TabsList className="bg-blue-100">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="approval">Approval Flow</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
                <TabsTrigger value="comments">Comments</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="mt-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-black mb-4">Store Information</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Store ID</p>
                      <p className="text-black font-medium">#123</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Location</p>
                      <p className="text-black font-medium">Andheri West, Mumbai</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Store Manager</p>
                      <p className="text-black font-medium">Rajesh Kumar</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Current Headcount</p>
                      <p className="text-black font-medium">45</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-black mb-4">Position Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Role</p>
                      <p className="text-black font-medium">Sales Associate</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Number of Positions</p>
                      <p className="text-black font-medium">2</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Employment Type</p>
                      <p className="text-black font-medium">Full-time, Permanent</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Department</p>
                      <p className="text-black font-medium">Sales</p>
                    </div>
                    <div className="col-span-2">
                      <p className="text-gray-600">Salary Range</p>
                      <p className="text-black font-medium">₹18,000 - ₹22,000/month</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-black mb-4">Justification</h3>
                  <div className="space-y-3 text-sm">
                    <div>
                      <p className="text-gray-600">Primary Reason</p>
                      <p className="text-black">Store expansion (new section opening)</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Business Impact</p>
                      <p className="text-black">High - Peak season approaching</p>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="approval" className="mt-6 space-y-4">
                {selectedRequisition.approvalFlow.map((stage) => (
                  <div key={stage.stage} className="border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      {getStatusIcon(stage.status)}
                      <h4 className="font-semibold text-black">{stage.stage}</h4>
                      <Badge variant="outline">{stage.status}</Badge>
                    </div>
                    {stage.approvedBy && (
                      <div className="text-sm text-gray-600">
                        <p>Approved by: {stage.approvedBy}</p>
                        <p>Date: {stage.date}</p>
                      </div>
                    )}
                    {stage.status === 'pending' && (
                      <p className="text-sm text-amber-400">SLA: {stage.slaRemaining} remaining</p>
                    )}
                  </div>
                ))}
              </TabsContent>

              <TabsContent value="documents" className="mt-6 space-y-3">
                <div className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50">
                  <p className="font-medium text-black">📄 Job Description</p>
                  <p className="text-xs text-gray-600">JD_SalesAssociate_v2.pdf</p>
                </div>
                <div className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50">
                  <p className="font-medium text-black">📊 Budget Approval</p>
                  <p className="text-xs text-gray-600">Budget_Q1_2025.xlsx</p>
                </div>
                <div className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50">
                  <p className="font-medium text-black">📋 Org Chart Update</p>
                  <p className="text-xs text-gray-600">OrgChart_Store123.pdf</p>
                </div>
              </TabsContent>

              <TabsContent value="comments" className="mt-6 space-y-4">
                <div className="text-sm text-gray-600">
                  <p className="mb-2">22 Jan, 4:02 PM - HR Manager</p>
                  <p className="text-black border-l-2 border-blue-600 pl-3 mb-4">
                    "Need clarification on training timeline..."
                  </p>
                </div>
                <div className="text-sm text-gray-600">
                  <p className="mb-2">22 Jan, 4:30 PM - Store Manager</p>
                  <p className="text-black border-l-2 border-emerald-600 pl-3">
                    "Responded with additional details..."
                  </p>
                </div>
                <Input placeholder="Add a comment..." className="mt-4 bg-blue-100 border-blue-300" />
              </TabsContent>
            </Tabs>

            {/* Footer Actions */}
            <div className="border-t border-blue-200 p-6 flex gap-2">
              <Button className="bg-emerald-600 hover:bg-emerald-700">Approve</Button>
              <Button variant="outline" className="border-blue-200 bg-transparent">Reject</Button>
              <Button variant="outline" className="border-blue-200 bg-transparent">Request More Info</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
