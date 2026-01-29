'use client'

import React, { useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  FunnelChart,
  Funnel,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Plus, Filter, Search, MoreVertical, Users } from 'lucide-react'
import { KPICard } from '@/components/kpi-card'

const recruitmentMetrics = [
  { title: 'Time-to-Hire', value: '18.5 days', trend: { direction: 'down' as const, percentage: 2.3, label: 'vs avg' }, status: 'good' as const },
  { title: 'Offer Accept Rate', value: '89%', trend: { direction: 'up' as const, percentage: 5, label: 'QoQ' }, status: 'excellent' as const },
  { title: 'Source Mix', value: 'Referral', trend: { direction: 'up' as const, percentage: 45, label: 'of hires' }, status: 'good' as const },
]

const funnelData = [
  { stage: 'Applied', value: 2456 },
  { stage: 'Screened', value: 1234 },
  { stage: 'Interviewed', value: 456 },
  { stage: 'Offered', value: 189 },
  { stage: 'Joined', value: 167 },
]

const hiringTrendData = [
  { month: 'Aug', time: 19.2 },
  { month: 'Sep', time: 18.8 },
  { month: 'Oct', time: 18.5 },
  { month: 'Nov', time: 19.1 },
  { month: 'Dec', time: 17.8 },
  { month: 'Jan', time: 18.5 },
]

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

const pipelineStages = [
  {
    name: 'APPLIED',
    count: 234,
    candidates: [
      { id: 1, name: 'Amit K.', role: 'Sales Asst', store: 'Store #123', appliedDaysAgo: 2 },
      { id: 2, name: 'Priya S.', role: 'Cashier', store: 'Store #456', appliedDaysAgo: 1 },
      { id: 3, name: 'Rajesh M.', role: 'Sales Asst', store: 'Store #789', appliedDaysAgo: 3 },
    ],
  },
  {
    name: 'SCREENING',
    count: 89,
    candidates: [
      { id: 4, name: 'Priya S.', role: 'Cashier', store: 'Store #456', status: 'Phone scheduled' },
      { id: 5, name: 'Neha R.', role: 'Manager', store: 'Store #123', status: 'Resume review' },
      { id: 6, name: 'Vikram P.', role: 'Sales Asst', store: 'Store #234', status: 'Waiting response' },
    ],
  },
  {
    name: 'INTERVIEW',
    count: 45,
    candidates: [
      { id: 7, name: 'Rahul M.', role: 'Manager', store: 'Store #789', interviewDate: '28 Jan 2PM' },
      { id: 8, name: 'Sarah K.', role: 'Sales', store: 'Store #123', interviewDate: '30 Jan 10AM' },
      { id: 9, name: 'Ankit D.', role: 'Cashier', store: 'Store #456', interviewDate: '31 Jan 3PM' },
    ],
  },
  {
    name: 'OFFERED',
    count: 23,
    candidates: [
      { id: 10, name: 'Sarah K.', role: 'Sales', store: 'Store #123', offeredDate: '24 Jan' },
      { id: 11, name: 'Manish G.', role: 'Manager', store: 'Store #456', offeredDate: '23 Jan' },
      { id: 12, name: 'Deepak S.', role: 'Sales Asst', store: 'Store #789', offeredDate: '25 Jan' },
    ],
  },
]

const jobPostings = [
  {
    id: 'J0234',
    title: 'Sales Associate',
    location: 'Mumbai - Store #12',
    posted: '5 days ago',
    applications: 89,
    status: 'Active',
  },
  {
    id: 'J0235',
    title: 'Cashier',
    location: 'Delhi - Store #45',
    posted: '3 days ago',
    applications: 156,
    status: 'Active',
  },
  {
    id: 'J0236',
    title: 'Store Manager (Critical)',
    location: 'Bangalore - Store #78',
    posted: '7 days ago',
    applications: 45,
    status: 'Urgent',
  },
  {
    id: 'J0237',
    title: 'Assistant Manager',
    location: 'Pune - Store #234',
    posted: '2 days ago',
    applications: 34,
    status: 'Active',
  },
]

export default function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState('pipeline')

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Recruitment</h1>
          <p className="text-gray-600">Applicant Tracking System & Hiring Pipeline</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          Post New Job
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="postings">Job Postings</TabsTrigger>
          <TabsTrigger value="candidates">Candidates</TabsTrigger>
          <TabsTrigger value="interviews">Interviews</TabsTrigger>
        </TabsList>

        {/* Pipeline Tab */}
        <TabsContent value="pipeline" className="space-y-6">
          {/* Filters */}
          <div className="flex gap-3">
            <div className="flex-1 max-w-xs">
              <Input placeholder="Search candidates..." className="bg-blue-50 border-blue-200" />
            </div>
            <Select>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue placeholder="Department" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Sales</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
                <SelectItem value="management">Management</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mumbai">Mumbai</SelectItem>
                <SelectItem value="delhi">Delhi</SelectItem>
                <SelectItem value="bangalore">Bangalore</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" className="border-blue-200 bg-transparent">
              <Filter size={18} />
            </Button>
          </div>

          {/* Kanban Pipeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pipelineStages.map((stage) => (
              <Card key={stage.name} className="border-border bg-white p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-black">{stage.name}</h3>
                  <Badge variant="outline">{stage.count}</Badge>
                </div>
                <div className="space-y-3">
                  {stage.candidates.slice(0, 3).map((candidate) => (
                    <div
                      key={candidate.id}
                      className="bg-blue-100 rounded-lg p-3 border border-blue-300 hover:border-blue-500 transition cursor-move"
                    >
                      <p className="font-medium text-black text-sm">{candidate.name}</p>
                      <p className="text-xs text-gray-600 mt-1">{candidate.role}</p>
                      <p className="text-xs text-gray-500 mt-1">{candidate.store}</p>
                      {('appliedDaysAgo' in candidate) && (
                        <p className="text-xs text-gray-500 mt-2">Applied {candidate.appliedDaysAgo}d ago</p>
                      )}
                      {('status' in candidate) && (
                        <p className="text-xs text-blue-400 mt-2">{candidate.status}</p>
                      )}
                      {('interviewDate' in candidate) && (
                        <p className="text-xs text-amber-400 mt-2">{candidate.interviewDate}</p>
                      )}
                      {('offeredDate' in candidate) && (
                        <p className="text-xs text-emerald-400 mt-2">Offered {candidate.offeredDate}</p>
                      )}
                      <div className="flex gap-2 mt-3">
                        <Button variant="ghost" size="sm" className="text-xs h-auto py-1 flex-1">
                          View
                        </Button>
                        <Button variant="ghost" size="icon" className="h-auto py-1 px-2">
                          <MoreVertical size={14} />
                        </Button>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" size="sm" className="w-full text-xs text-gray-600">
                    + {stage.count - 3} more
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {recruitmentMetrics.map((metric) => (
              <KPICard
                key={metric.title}
                title={metric.title}
                value={metric.value}
                trend={metric.trend}
                status={metric.status}
              />
            ))}
          </div>

          {/* Hiring Funnel */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Recruitment Funnel</h3>
            <div className="space-y-3">
              {funnelData.map((item) => (
                <div key={item.stage}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-black">{item.stage}</p>
                    <p className="text-sm text-gray-600">{item.value.toLocaleString()}</p>
                  </div>
                  <div className="h-8 bg-blue-100 rounded-lg overflow-hidden">
                    <div
                      className={`h-full flex items-center px-3 text-black text-xs font-semibold ${
                        item.stage === 'Applied'
                          ? 'bg-blue-600'
                          : item.stage === 'Screened'
                            ? 'bg-blue-500'
                            : item.stage === 'Interviewed'
                              ? 'bg-blue-500'
                              : item.stage === 'Offered'
                                ? 'bg-emerald-500'
                                : 'bg-emerald-600'
                      }`}
                      style={{ width: `${(item.value / funnelData[0].value) * 100}%` }}
                    >
                      {((item.value / funnelData[0].value) * 100).toFixed(1)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-600 mt-6">
              Overall Conversion Rate: 6.8% (Applied → Joined)
            </p>
          </Card>

          {/* Time-to-Hire Trend */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Time-to-Hire Trend (Last 6 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={hiringTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Line type="monotone" dataKey="time" stroke="#3b82f6" strokeWidth={2} name="Days" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* Job Postings Tab */}
        <TabsContent value="postings" className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Title</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Location</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Posted</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Applications</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobPostings.map((job) => (
                  <tr key={job.id} className="border-b border-blue-200 hover:bg-blue-50/50">
                    <td className="py-3 px-4 text-black">{job.id}</td>
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-black">{job.title}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{job.location}</td>
                    <td className="py-3 px-4 text-gray-600">{job.posted}</td>
                    <td className="py-3 px-4">
                      <span className="font-semibold text-black">{job.applications}</span>
                    </td>
                    <td className="py-3 px-4">
                      <Badge
                        variant={job.status === 'Urgent' ? 'destructive' : 'outline'}
                      >
                        {job.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-xs">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs">
                          Pause
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Candidates Tab */}
        <TabsContent value="candidates" className="space-y-6">
          <div className="flex gap-3">
            <Input placeholder="Search candidates by name, email..." className="flex-1 bg-blue-50 border-blue-200" />
            <Select>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue placeholder="Pipeline Stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="applied">Applied</SelectItem>
                <SelectItem value="screening">Screening</SelectItem>
                <SelectItem value="interview">Interview</SelectItem>
                <SelectItem value="offered">Offered</SelectItem>
                <SelectItem value="all">All</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" className="border-blue-200 bg-transparent">
              <Filter size={18} />
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Candidate</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Applied For</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Stage</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Rating</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Applied Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: 'Priya Sharma', email: 'priya.sharma@email.com', position: 'Sales Associate', stage: 'Interview', rating: 4.5, date: '20 Jan' },
                  { name: 'Rahul Gupta', email: 'rahul.g@email.com', position: 'Manager', stage: 'Screening', rating: 3.8, date: '18 Jan' },
                  { name: 'Sarah Khan', email: 'sarah.k@email.com', position: 'Cashier', stage: 'Offered', rating: 4.8, date: '15 Jan' },
                  { name: 'Vikram Patel', email: 'vikram.p@email.com', position: 'Sales Associate', stage: 'Applied', rating: 3.5, date: '22 Jan' },
                  { name: 'Neha Rao', email: 'neha.rao@email.com', position: 'Assistant Manager', stage: 'Interview', rating: 4.2, date: '19 Jan' },
                ].map((candidate, idx) => (
                  <tr key={idx} className="border-b border-blue-200 hover:bg-blue-50/50">
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-black">{candidate.name}</p>
                        <p className="text-xs text-gray-600">{candidate.email}</p>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{candidate.position}</td>
                    <td className="py-3 px-4">
                      <Badge variant="outline" className={
                        candidate.stage === 'Offered' ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' :
                        candidate.stage === 'Interview' ? 'bg-blue-600/20 border-blue-500 text-blue-400' :
                        candidate.stage === 'Screening' ? 'bg-amber-600/20 border-amber-500 text-amber-400' :
                        'bg-blue-100'
                      }>
                        {candidate.stage}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-400">★</span>
                        <span className="text-black font-medium">{candidate.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{candidate.date}</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="text-xs">View Profile</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Interviews Tab */}
        <TabsContent value="interviews" className="space-y-6">
          <div className="flex gap-3 mb-6">
            <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Plus size={18} />
              Schedule Interview
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {[
              { name: 'Today', interviews: [
                { candidate: 'Sarah Khan', role: 'Sales Associate', time: '2:00 PM', interviewer: 'Rajesh Kumar', status: 'Scheduled' },
                { candidate: 'Rahul Gupta', role: 'Manager', time: '4:30 PM', interviewer: 'Priya Desai', status: 'Rescheduled' },
              ]},
              { name: 'This Week', interviews: [
                { candidate: 'Ankit Sharma', role: 'Cashier', time: 'Wed 11:00 AM', interviewer: 'Suresh Menon', status: 'Scheduled' },
                { candidate: 'Deepa Nair', role: 'Sales', time: 'Thu 3:00 PM', interviewer: 'Rajesh Kumar', status: 'Scheduled' },
                { candidate: 'Vikram Patel', role: 'Manager', time: 'Fri 10:00 AM', interviewer: 'Priya Desai', status: 'Pending' },
              ]},
              { name: 'Next Week', interviews: [
                { candidate: 'Mohit Singh', role: 'Sales Associate', time: 'Mon 9:00 AM', interviewer: 'Suresh Menon', status: 'Scheduled' },
                { candidate: 'Lisa Fernandes', role: 'Cashier', time: 'Wed 2:00 PM', interviewer: 'Rajesh Kumar', status: 'Scheduled' },
              ]},
            ].map((timeframe, idx) => (
              <Card key={idx} className="border-border bg-white p-6">
                <h3 className="font-semibold text-black mb-4">{timeframe.name}</h3>
                <div className="space-y-3">
                  {timeframe.interviews.map((interview, iIdx) => (
                    <div key={iIdx} className="border border-blue-200 rounded-lg p-3 hover:bg-blue-100/50 transition">
                      <p className="font-medium text-black text-sm">{interview.candidate}</p>
                      <p className="text-xs text-gray-600 mt-1">{interview.role}</p>
                      <p className="text-xs text-blue-400 mt-2">{interview.time}</p>
                      <p className="text-xs text-gray-600 mt-1">Interviewer: {interview.interviewer}</p>
                      <div className="flex items-center justify-between mt-3">
                        <Badge variant="outline" className={
                          interview.status === 'Scheduled' ? 'bg-blue-600/20 border-blue-500 text-blue-400' :
                          interview.status === 'Pending' ? 'bg-amber-600/20 border-amber-500 text-amber-400' :
                          'bg-blue-100'
                        }>
                          {interview.status}
                        </Badge>
                        <Button variant="ghost" size="sm" className="text-xs">Join</Button>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
