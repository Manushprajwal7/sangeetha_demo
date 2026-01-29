'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { CheckCircle, AlertCircle, Clock, Shield, Plus } from 'lucide-react'
import { KPICard } from '@/components/kpi-card'
import { useState } from 'react'

export default function CompliancePage() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const complianceItems = [
    { category: 'Legal Documents', items: 'RTI, MOA, Policies', score: 95, status: 'Excellent' },
    { category: 'Statutory Filings', items: 'PF, ESI, TDS Returns', score: 88, status: 'Good' },
    { category: 'Employee Records', items: 'Personal, Family, Medical', score: 92, status: 'Excellent' },
    { category: 'Training & Certifications', items: 'Safety, Compliance Modules', score: 78, status: 'Needs Attention' },
    { category: 'Audit Trails', items: 'System logs, Access records', score: 100, status: 'Excellent' },
    { category: 'Data Privacy', items: 'GDPR, Data Protection', score: 96, status: 'Excellent' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Compliance</h1>
          <p className="text-gray-600">Policy Adherence & Risk Management</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          New Task
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="calendar">Calendar</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="audit-history">Audit History</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          {/* Health Score */}
          <KPICard
            title="COMPLIANCE HEALTH"
            value="94/100"
            status="excellent"
            footer={
              <div className="flex gap-6 text-xs">
                <div>
                  <p className="text-gray-600">Grade</p>
                  <p className="text-emerald-400 font-bold text-lg">A</p>
                </div>
                <div>
                  <p className="text-gray-600">Critical Items</p>
                  <p className="text-black font-semibold">3</p>
                </div>
              </div>
            }
          />

          {/* Compliance Categories */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {complianceItems.map((item) => (
              <Card key={item.category} className="p-6 border-border bg-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-black">{item.category}</h3>
                  <Badge variant={item.score >= 90 ? 'default' : item.score >= 80 ? 'secondary' : 'destructive'}>
                    {item.score}%
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 mb-4">{item.items}</p>
                <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      item.score >= 90
                        ? 'bg-emerald-500'
                        : item.score >= 80
                          ? 'bg-blue-500'
                          : 'bg-amber-500'
                    }`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>

          {/* Active Audits */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6 flex items-center gap-2">
              <Shield size={20} />
              Active Audits & Inspections
            </h3>
            <div className="space-y-3">
              {[
                { audit: 'Annual Statutory Audit', schedule: '15 Feb 2025', status: 'Scheduled' },
                { audit: 'Internal Compliance Review', schedule: 'In Progress', status: 'Active' },
                { audit: 'Data Privacy Assessment', schedule: '5 Feb 2025', status: 'Scheduled' },
              ].map((item) => (
                <div key={item.audit} className="border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-black">{item.audit}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.schedule}</p>
                  </div>
                  <Badge variant={item.status === 'Active' ? 'destructive' : 'outline'}>
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Compliance Tasks */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6 flex items-center gap-2">
              <Clock size={20} />
              Upcoming Compliance Tasks
            </h3>
            <div className="space-y-3">
              {[
                { task: 'PF Contribution Filing', due: '7 days', priority: 'critical' },
                { task: 'ESI Returns Submission', due: '15 days', priority: 'high' },
                { task: 'Document Renewal (47 employees)', due: '7 days', priority: 'critical' },
                { task: 'Training Certificate Updates', due: '30 days', priority: 'normal' },
              ].map((item) => (
                <div key={item.task} className="flex items-center justify-between p-3 bg-blue-100/30 rounded-lg">
                  <div>
                    <p className="font-medium text-black text-sm">{item.task}</p>
                    <p className="text-xs text-gray-600 mt-1">Due in {item.due}</p>
                  </div>
                  <Badge
                    variant={
                      item.priority === 'critical'
                        ? 'destructive'
                        : item.priority === 'high'
                          ? 'secondary'
                          : 'outline'
                    }
                  >
                    {item.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-6">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Compliance Calendar</h3>
            <div className="grid grid-cols-7 gap-2 mb-6">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                <div key={day} className="text-center text-gray-600 text-sm font-semibold py-2">
                  {day}
                </div>
              ))}
              {Array.from({ length: 35 }).map((_, i) => {
                const day = (i % 7) + 1
                const isHighlighted = [3, 7, 15, 22, 28].includes(day)
                return (
                  <div
                    key={i}
                    className={`p-3 rounded-lg text-center text-sm transition ${
                      isHighlighted
                        ? 'bg-amber-600/30 border border-amber-500 text-black font-semibold'
                        : 'bg-blue-100/30 text-black/80 hover:bg-blue-100/50'
                    }`}
                  >
                    {day}
                  </div>
                )
              })}
            </div>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600 font-semibold mb-3">Upcoming Dates:</p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-rose-500 rounded-full" />
                  <span className="text-black">3 Feb - PF Contribution Deadline</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-black">7 Feb - ESI Returns Due</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full" />
                  <span className="text-black">15 Feb - Annual Audit Start</span>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="tasks" className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Task</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Category</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Due Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Owner</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { task: 'PF Contribution Filing', category: 'Statutory', due: '3 Feb 2025', status: 'Critical', owner: 'Finance Team', icon: AlertCircle },
                  { task: 'ESI Returns Submission', category: 'Statutory', due: '7 Feb 2025', status: 'Pending', owner: 'HR Manager', icon: Clock },
                  { task: 'Annual Statutory Audit', category: 'Audit', due: '15 Feb 2025', status: 'Scheduled', owner: 'Audit Lead', icon: Shield },
                  { task: 'Document Renewal', category: 'Records', due: '3 Feb 2025', status: 'In Progress', owner: 'HR Team', icon: CheckCircle },
                  { task: 'Training Certificate Updates', category: 'Training', due: '28 Feb 2025', status: 'Not Started', owner: 'L&D Team', icon: Clock },
                ].map((item, idx) => (
                  <tr key={idx} className="border-b border-blue-200 hover:bg-blue-100/30">
                    <td className="py-3 px-4 text-black font-medium">{item.task}</td>
                    <td className="py-3 px-4 text-gray-600">{item.category}</td>
                    <td className="py-3 px-4 text-gray-600">{item.due}</td>
                    <td className="py-3 px-4">
                      <Badge variant={
                        item.status === 'Critical' ? 'destructive' :
                        item.status === 'Pending' ? 'secondary' :
                        item.status === 'In Progress' ? 'outline' :
                        'outline'
                      }>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{item.owner}</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="text-xs">View</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        <TabsContent value="audit-history" className="space-y-6">
          <div className="space-y-4">
            {[
              { date: '31 Dec 2024', audit: 'Year-End Compliance Review', status: 'Completed', findings: 2, severity: 'Minor' },
              { date: '15 Oct 2024', audit: 'Mid-Year Internal Audit', status: 'Completed', findings: 4, severity: 'Medium' },
              { date: '5 Aug 2024', audit: 'Data Privacy Assessment', status: 'Completed', findings: 0, severity: 'None' },
              { date: '22 May 2024', audit: 'Q1 Compliance Check', status: 'Completed', findings: 3, severity: 'Minor' },
              { date: '10 Feb 2024', audit: 'Annual Statutory Audit 2023', status: 'Completed', findings: 1, severity: 'Low' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-border bg-white hover:border-blue-300 transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold text-black text-lg">{item.audit}</p>
                    <p className="text-sm text-gray-600 mt-1">{item.date}</p>
                  </div>
                  <Badge className={item.status === 'Completed' ? 'bg-emerald-600' : 'bg-blue-600'}>
                    {item.status}
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-gray-600 text-xs">Findings</p>
                    <p className="text-black font-semibold">{item.findings}</p>
                  </div>
                  <div>
                    <p className="text-gray-600 text-xs">Severity Level</p>
                    <p className="text-black font-semibold">{item.severity}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-200 flex gap-2">
                  <Button variant="ghost" size="sm" className="text-xs">View Report</Button>
                  <Button variant="ghost" size="sm" className="text-xs">Download</Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
