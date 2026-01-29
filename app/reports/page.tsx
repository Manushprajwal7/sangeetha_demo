'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Plus, Download, BarChart3, Clock, CheckCircle } from 'lucide-react'
import { useState } from 'react'

export default function ReportsPage() {
  const [activeTab, setActiveTab] = useState('standard')

  const standardReports = [
    { id: 1, title: 'Workforce Summary', desc: 'Employee count, roles, departments', category: 'HR', lastRun: '2 days ago', nextRun: 'On demand' },
    { id: 2, title: 'Payroll Analysis', desc: 'Cost breakdown, variance analysis', category: 'Finance', lastRun: '5 days ago', nextRun: 'Monthly' },
    { id: 3, title: 'Attendance Report', desc: 'Compliance, patterns, alerts', category: 'Operations', lastRun: 'Today', nextRun: 'Daily' },
    { id: 4, title: 'Recruitment Metrics', desc: 'Hiring funnel, time-to-hire', category: 'Recruitment', lastRun: '1 day ago', nextRun: 'Weekly' },
    { id: 5, title: 'Compliance Audit', desc: 'Policy adherence, violations', category: 'Compliance', lastRun: '3 days ago', nextRun: 'Monthly' },
    { id: 6, title: 'Attrition Analysis', desc: 'Turnover trends, risk factors', category: 'HR Analytics', lastRun: '1 week ago', nextRun: 'Quarterly' },
  ]

  const generatedReports = [
    { id: 101, title: 'January 2025 Payroll Summary', type: 'Payroll Analysis', generatedBy: 'Rajesh Kumar', date: '29 Jan 2025, 2:30 PM', size: '2.4 MB' },
    { id: 102, title: 'Q4 2024 Attendance Trends', type: 'Attendance Report', generatedBy: 'Priya Desai', date: '28 Jan 2025, 10:15 AM', size: '1.8 MB' },
    { id: 103, title: 'Monthly Compliance Review - Dec 2024', type: 'Compliance Audit', generatedBy: 'Suresh Menon', date: '31 Dec 2024, 4:45 PM', size: '3.2 MB' },
    { id: 104, title: 'Recruitment Pipeline Analysis', type: 'Recruitment Metrics', generatedBy: 'HR Team', date: '27 Jan 2025, 9:00 AM', size: '1.5 MB' },
  ]

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Reports</h1>
          <p className="text-gray-600">Business Intelligence & Analytics</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <Plus size={18} />
          Generate Report
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="standard">Standard Reports</TabsTrigger>
          <TabsTrigger value="generated">Generated Reports</TabsTrigger>
          <TabsTrigger value="builder">Custom Builder</TabsTrigger>
        </TabsList>

        {/* Standard Reports Tab */}
        <TabsContent value="standard" className="space-y-6">
          <div className="flex gap-3 mb-4">
            <Input placeholder="Search reports..." className="flex-1 max-w-xs bg-blue-50 border-blue-200" />
            <Select>
              <SelectTrigger className="w-40 bg-blue-50 border-blue-200">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="hr">HR</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="operations">Operations</SelectItem>
                <SelectItem value="compliance">Compliance</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {standardReports.map((report) => (
              <Card key={report.id} className="p-6 border-border bg-white hover:border-blue-300 transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <BarChart3 size={24} className="text-blue-400" />
                    <h3 className="font-semibold text-black">{report.title}</h3>
                  </div>
                  <Badge variant="outline" className="text-xs">{report.category}</Badge>
                </div>
                <p className="text-sm text-gray-600 mb-4">{report.desc}</p>
                <div className="text-xs text-gray-500 space-y-1 mb-4">
                  <div className="flex justify-between">
                    <span>Last Run:</span>
                    <span>{report.lastRun}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Schedule:</span>
                    <span>{report.nextRun}</span>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="gap-2 text-blue-400 hover:text-blue-300 w-full">
                  <Download size={16} />
                  Download
                </Button>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Generated Reports Tab */}
        <TabsContent value="generated" className="space-y-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Report Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Type</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Generated By</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Size</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {generatedReports.map((report) => (
                  <tr key={report.id} className="border-b border-blue-200 hover:bg-blue-100/30">
                    <td className="py-3 px-4">
                      <p className="font-medium text-black">{report.title}</p>
                    </td>
                    <td className="py-3 px-4 text-gray-600">{report.type}</td>
                    <td className="py-3 px-4 text-gray-600">{report.generatedBy}</td>
                    <td className="py-3 px-4 text-gray-600">{report.date}</td>
                    <td className="py-3 px-4 text-gray-600">{report.size}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-xs gap-1">
                          <Download size={14} />
                          Download
                        </Button>
                        <Button variant="ghost" size="sm" className="text-xs">View</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* Custom Report Builder Tab */}
        <TabsContent value="builder" className="space-y-6">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Create Custom Report</h3>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Report Name</label>
                  <Input placeholder="e.g., Weekly Payroll Summary" className="bg-blue-100 border-blue-300" />
                </div>
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Report Type</label>
                  <Select>
                    <SelectTrigger className="bg-blue-100 border-blue-300">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payroll">Payroll</SelectItem>
                      <SelectItem value="attendance">Attendance</SelectItem>
                      <SelectItem value="recruitment">Recruitment</SelectItem>
                      <SelectItem value="compliance">Compliance</SelectItem>
                      <SelectItem value="analytics">Analytics</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Date Range</label>
                  <Select>
                    <SelectTrigger className="bg-blue-100 border-blue-300">
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="today">Today</SelectItem>
                      <SelectItem value="week">This Week</SelectItem>
                      <SelectItem value="month">This Month</SelectItem>
                      <SelectItem value="quarter">This Quarter</SelectItem>
                      <SelectItem value="year">This Year</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Include Sections</label>
                  <Select>
                    <SelectTrigger className="bg-blue-100 border-blue-300">
                      <SelectValue placeholder="Select sections" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="summary">Summary</SelectItem>
                      <SelectItem value="detailed">Detailed Data</SelectItem>
                      <SelectItem value="charts">Charts & Graphs</SelectItem>
                      <SelectItem value="all">All</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-black block mb-2">Recipients (Email)</label>
                <Input placeholder="email1@company.com, email2@company.com" className="bg-blue-100 border-blue-300" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Schedule</label>
                  <Select>
                    <SelectTrigger className="bg-blue-100 border-blue-300">
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="once">Once</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                      <SelectItem value="monthly">Monthly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium text-black block mb-2">Export Format</label>
                  <Select>
                    <SelectTrigger className="bg-blue-100 border-blue-300">
                      <SelectValue placeholder="Select format" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pdf">PDF</SelectItem>
                      <SelectItem value="xlsx">Excel</SelectItem>
                      <SelectItem value="csv">CSV</SelectItem>
                      <SelectItem value="all">All</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button className="bg-blue-600 hover:bg-blue-700">Create Report</Button>
                <Button variant="outline" className="border-blue-200 bg-transparent">Preview</Button>
                <Button variant="outline" className="border-blue-200 bg-transparent">Save as Template</Button>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
