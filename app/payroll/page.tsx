'use client'

import React, { useState } from 'react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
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
import { KPICard } from '@/components/kpi-card'
import { DollarSign, TrendingUp, AlertCircle, Download } from 'lucide-react'

const payrollData = [
  { month: 'Aug', actual: 24.2, budget: 25.2, variance: -1.0 },
  { month: 'Sep', actual: 24.5, budget: 25.2, variance: -0.7 },
  { month: 'Oct', actual: 24.8, budget: 25.2, variance: -0.4 },
  { month: 'Nov', actual: 25.1, budget: 26.0, variance: -0.9 },
  { month: 'Dec', actual: 25.5, budget: 26.5, variance: -1.0 },
  { month: 'Jan', actual: 24.8, budget: 25.2, variance: -0.4 },
]

const costBreakdown = [
  { category: 'Base Salary', amount: 18.2 },
  { category: 'Benefits', amount: 3.8 },
  { category: 'Allowances', amount: 1.5 },
  { category: 'Overtime', amount: 0.9 },
  { category: 'Deductions', amount: -0.6 },
]

const payrollCycles = [
  {
    cycle: 'January 2025',
    status: 'Processed',
    employees: 12847,
    amount: '₹24.8 Cr',
    processedDate: '29 Jan 2025',
  },
  {
    cycle: 'December 2024',
    status: 'Completed',
    employees: 12756,
    amount: '₹25.5 Cr',
    processedDate: '31 Dec 2024',
  },
  {
    cycle: 'November 2024',
    status: 'Completed',
    employees: 12654,
    amount: '₹25.1 Cr',
    processedDate: '30 Nov 2024',
  },
]

const payslips = [
  { empId: 'EMP001', name: 'Rajesh Kumar', role: 'Manager', netPay: '₹45,230', status: 'Paid' },
  { empId: 'EMP002', name: 'Priya Sharma', role: 'Sales Asst', netPay: '₹22,150', status: 'Paid' },
  { empId: 'EMP003', name: 'Amit Patel', role: 'Cashier', netPay: '₹19,870', status: 'Paid' },
  { empId: 'EMP004', name: 'Sarah Khan', role: 'Sales Asst', netPay: '₹21,340', status: 'Pending' },
  { empId: 'EMP005', name: 'Vikram Singh', role: 'Manager', netPay: '₹44,560', status: 'Paid' },
]

export default function PayrollPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-black mb-2">Payroll Management</h1>
          <p className="text-gray-600">Salary Processing & Financial Analytics</p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <DollarSign size={18} />
          Run Payroll
        </Button>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="cycles">Payroll Cycles</TabsTrigger>
          <TabsTrigger value="payslips">Payslips</TabsTrigger>
          <TabsTrigger value="disbursement">Disbursement</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KPICard
              title="MONTHLY PAYROLL"
              value="₹24.8 Cr"
              trend={{ direction: 'down', percentage: 3.1, label: 'vs last month' }}
              status="good"
              footer={
                <div className="flex gap-6 text-xs">
                  <div>
                    <p className="text-gray-600">Budget</p>
                    <p className="text-black font-semibold">₹25.2 Cr</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Saved</p>
                    <p className="text-emerald-400 font-semibold">1.6%</p>
                  </div>
                </div>
              }
            />
            <KPICard
              title="EMPLOYEES PROCESSED"
              value="12,847"
              trend={{ direction: 'up', percentage: 0.7, label: 'vs last month' }}
              status="good"
              footer={
                <div className="flex gap-6 text-xs">
                  <div>
                    <p className="text-gray-600">Paid</p>
                    <p className="text-emerald-400 font-semibold">12,823</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Pending</p>
                    <p className="text-amber-400 font-semibold">24</p>
                  </div>
                </div>
              }
            />
            <KPICard
              title="BUDGET VARIANCE"
              value="-₹40L"
              trend={{ direction: 'down', percentage: 1.6, label: 'under budget' }}
              status="excellent"
              footer={
                <div className="flex gap-6 text-xs">
                  <div>
                    <p className="text-gray-600">Utilization</p>
                    <p className="text-black font-semibold">98.4%</p>
                  </div>
                </div>
              }
            />
          </div>

          {/* Current Payroll Status */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Current Payroll Status</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-blue-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2">January 2025</p>
                <p className="text-3xl font-bold text-black mb-3">Processed</p>
                <div className="space-y-1 text-sm">
                  <p className="text-gray-700">Employees: <span className="font-semibold">12,847</span></p>
                  <p className="text-gray-700">Amount: <span className="font-semibold">₹24.8 Cr</span></p>
                  <p className="text-gray-600 text-xs mt-2">Processed: 29 Jan 2025</p>
                </div>
              </div>
              <div className="border border-blue-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2">Breakdown</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Base Salary</span>
                    <span className="text-black font-semibold">₹18.2 Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Benefits</span>
                    <span className="text-black font-semibold">₹3.8 Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Allowances</span>
                    <span className="text-black font-semibold">₹1.5 Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Overtime</span>
                    <span className="text-black font-semibold">₹0.9 Cr</span>
                  </div>
                </div>
              </div>
              <div className="border border-blue-200 rounded-lg p-4">
                <p className="text-gray-600 mb-2">Distribution Status</p>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Paid</span>
                      <span className="text-emerald-400">12,823</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Pending</span>
                      <span className="text-amber-400">24</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Failed</span>
                      <span className="text-rose-400">0</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Payroll Trend */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Payroll Trend (6 Months)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <ComposedChart data={payrollData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Legend />
                <Bar dataKey="actual" fill="#3b82f6" name="Actual (₹ Cr)" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="budget" stroke="#10b981" strokeWidth={2} name="Budget (₹ Cr)" />
              </ComposedChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* Payroll Cycles Tab */}
        <TabsContent value="cycles">
          <Card className="p-6 border-border bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Cycle</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Employees</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Processed Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payrollCycles.map((cycle) => (
                  <tr key={cycle.cycle} className="border-b border-blue-200 hover:bg-blue-100/30">
                    <td className="py-3 px-4 text-black font-medium">{cycle.cycle}</td>
                    <td className="py-3 px-4">
                      <Badge variant={cycle.status === 'Processed' ? 'default' : 'outline'}>
                        {cycle.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{cycle.employees.toLocaleString()}</td>
                    <td className="py-3 px-4 text-black font-semibold">{cycle.amount}</td>
                    <td className="py-3 px-4 text-gray-600">{cycle.processedDate}</td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="text-xs gap-1">
                        <Download size={14} />
                        Report
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>

        {/* Payslips Tab */}
        <TabsContent value="payslips">
          <Card className="p-6 border-border bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Employee ID</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Role</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Net Pay</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Actions</th>
                </tr>
              </thead>
              <tbody>
                {payslips.map((slip) => (
                  <tr key={slip.empId} className="border-b border-blue-200 hover:bg-blue-100/30">
                    <td className="py-3 px-4 text-gray-700">{slip.empId}</td>
                    <td className="py-3 px-4 text-black font-medium">{slip.name}</td>
                    <td className="py-3 px-4 text-gray-700">{slip.role}</td>
                    <td className="py-3 px-4 text-black font-semibold">{slip.netPay}</td>
                    <td className="py-3 px-4">
                      <Badge variant={slip.status === 'Paid' ? 'default' : 'outline'}>
                        {slip.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <Button variant="ghost" size="sm" className="text-xs gap-1">
                        <Download size={14} />
                        View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>

        {/* Disbursement Tab */}
        <TabsContent value="disbursement" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <KPICard title="Total Disbursed" value="₹24.6 Cr" trend={{ direction: 'up', percentage: 99.1, label: 'of total' }} status="excellent" />
            <KPICard title="Successfully Processed" value="12,823" trend={{ direction: 'up', percentage: 99.8, label: 'success rate' }} status="excellent" />
            <KPICard title="Pending Disbursement" value="24" trend={{ direction: 'down', percentage: 0.2, label: 'of total' }} status="warning" />
            <KPICard title="Failed Transactions" value="0" trend={{ direction: 'up', percentage: 0, label: 'vs target' }} status="excellent" />
          </div>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Disbursement Status by Bank</h3>
            <div className="space-y-3">
              {[
                { bank: 'ICICI Bank', count: 3245, status: 'Processed', amount: '₹7.2 Cr', time: '2:15 PM' },
                { bank: 'HDFC Bank', count: 2890, status: 'Processed', amount: '₹6.4 Cr', time: '2:10 PM' },
                { bank: 'State Bank of India', count: 4123, status: 'Processed', amount: '₹9.1 Cr', time: '2:08 PM' },
                { bank: 'Axis Bank', count: 1876, status: 'Processed', amount: '₹4.2 Cr', time: '2:05 PM' },
                { bank: 'Other Banks', count: 689, status: 'In Progress', amount: '₹1.5 Cr', time: '2:00 PM' },
              ].map((item, idx) => (
                <div key={idx} className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50 transition">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="font-medium text-black">{item.bank}</p>
                      <p className="text-sm text-gray-600">{item.count.toLocaleString()} employees</p>
                    </div>
                    <Badge className={item.status === 'Processed' ? 'bg-emerald-600' : 'bg-blue-600'}>
                      {item.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-black font-semibold">{item.amount}</span>
                    <span className="text-gray-600 text-xs">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Failed Transactions & Exceptions</h3>
            <div className="space-y-3">
              <div className="border border-blue-200 rounded-lg p-4 bg-rose-500/5">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-medium text-black">Employee: Sarah Khan (EMP004)</p>
                    <p className="text-sm text-gray-600">Reason: Invalid Bank Account Number</p>
                  </div>
                  <Badge variant="destructive">Failed</Badge>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" className="text-xs bg-blue-600 hover:bg-blue-700">Update Account</Button>
                  <Button size="sm" variant="outline" className="text-xs border-blue-200 bg-transparent">Retry</Button>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-4">All other transactions completed successfully. No additional exceptions.</p>
          </Card>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Bank Confirmation Status</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-blue-200">
                    <th className="text-left py-3 px-4 font-semibold text-black">Bank</th>
                    <th className="text-left py-3 px-4 font-semibold text-black">File Submitted</th>
                    <th className="text-left py-3 px-4 font-semibold text-black">Processed</th>
                    <th className="text-left py-3 px-4 font-semibold text-black">Confirmation</th>
                    <th className="text-left py-3 px-4 font-semibold text-black">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { bank: 'ICICI', submitted: '29 Jan 2PM', processed: '29 Jan 2:15PM', confirm: '✓ Confirmed', status: 'Done' },
                    { bank: 'HDFC', submitted: '29 Jan 2PM', processed: '29 Jan 2:10PM', confirm: '✓ Confirmed', status: 'Done' },
                    { bank: 'SBI', submitted: '29 Jan 2PM', processed: '29 Jan 2:08PM', confirm: '✓ Confirmed', status: 'Done' },
                    { bank: 'Axis', submitted: '29 Jan 2PM', processed: '29 Jan 2:05PM', confirm: '✓ Confirmed', status: 'Done' },
                    { bank: 'Other', submitted: '29 Jan 2PM', processed: 'In Progress', confirm: 'Awaited', status: 'Pending' },
                  ].map((item, idx) => (
                    <tr key={idx} className="border-b border-blue-200 hover:bg-blue-100/30">
                      <td className="py-3 px-4 text-black font-medium">{item.bank}</td>
                      <td className="py-3 px-4 text-gray-700">{item.submitted}</td>
                      <td className="py-3 px-4 text-gray-700">{item.processed}</td>
                      <td className="py-3 px-4 text-black">{item.confirm}</td>
                      <td className="py-3 px-4"><Badge variant={item.status === 'Done' ? 'default' : 'outline'}>{item.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Cost Breakdown</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={costBreakdown}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="category" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))', borderRadius: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* Reports Tab */}
        <TabsContent value="reports">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Report Generation</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Button variant="outline" className="border-blue-200 h-auto py-3 justify-start gap-3 bg-transparent">
                <Download size={18} />
                <div className="text-left">
                  <p className="font-medium">Monthly Payroll Report</p>
                  <p className="text-xs text-gray-600">January 2025</p>
                </div>
              </Button>
              <Button variant="outline" className="border-blue-200 h-auto py-3 justify-start gap-3 bg-transparent">
                <Download size={18} />
                <div className="text-left">
                  <p className="font-medium">Statutory Reports (PF, ESI)</p>
                  <p className="text-xs text-gray-600">January 2025</p>
                </div>
              </Button>
              <Button variant="outline" className="border-blue-200 h-auto py-3 justify-start gap-3 bg-transparent">
                <Download size={18} />
                <div className="text-left">
                  <p className="font-medium">Cost Center Analysis</p>
                  <p className="text-xs text-gray-600">Last 6 Months</p>
                </div>
              </Button>
              <Button variant="outline" className="border-blue-200 h-auto py-3 justify-start gap-3 bg-transparent">
                <Download size={18} />
                <div className="text-left">
                  <p className="font-medium">Variance Analysis</p>
                  <p className="text-xs text-gray-600">January 2025</p>
                </div>
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
