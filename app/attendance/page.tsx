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
  Cell,
} from 'recharts'
import { Card } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { KPICard } from '@/components/kpi-card'
import { Clock, AlertCircle, TrendingUp, MapPin } from 'lucide-react'

const attendanceOverview = [
  {
    title: 'Punched In',
    value: '11,234',
    percentage: 87.4,
    status: 'good' as const,
    icon: <Clock size={20} />,
  },
  {
    title: 'On Time',
    value: '10,456',
    percentage: 93.1,
    status: 'excellent' as const,
    icon: <TrendingUp size={20} />,
  },
  {
    title: 'Late',
    value: '778',
    percentage: 6.9,
    status: 'warning' as const,
    icon: <AlertCircle size={20} />,
  },
  {
    title: 'Absent',
    value: '1,613',
    percentage: 12.6,
    status: 'critical' as const,
    icon: <MapPin size={20} />,
  },
]

const dailyAttendanceData = [
  { day: 'Mon 25', punched: 11200, onTime: 10500, late: 700, absent: 1647 },
  { day: 'Tue 26', punched: 11350, onTime: 10650, late: 700, absent: 1497 },
  { day: 'Wed 27', punched: 11400, onTime: 10700, late: 700, absent: 1447 },
  { day: 'Thu 28', punched: 11450, onTime: 10750, late: 700, absent: 1397 },
  { day: 'Fri 29', punched: 11234, onTime: 10456, late: 778, absent: 1613 },
]

const storePerformance = [
  { store: 'Store #123', attended: 45, absent: 3, late: 2, compliance: '98%' },
  { store: 'Store #456', attended: 38, absent: 2, late: 4, compliance: '95%' },
  { store: 'Store #789', attended: 42, absent: 4, late: 1, compliance: '94%' },
  { store: 'Store #234', attended: 40, absent: 5, late: 3, compliance: '92%' },
  { store: 'Store #345', attended: 35, absent: 6, late: 5, compliance: '85%' },
]

const liveActivityFeed = [
  { time: '12:47:23', name: 'Amit K.', action: 'Punched In', store: 'Store #234', geo: 'Verified' },
  { time: '12:46:18', name: 'Priya S.', action: 'Punched In', store: 'Store #456', geo: 'Verified' },
  { time: '12:45:02', name: 'Rajesh M.', action: 'Punched In', store: 'Store #789', geo: 'Verified' },
  { time: '12:43:45', name: 'Sarah K.', action: 'Punched In (Late)', store: 'Store #123', geo: 'Verified' },
  { time: '12:42:30', name: 'Vikram P.', action: 'Already Punched In', store: 'Store #567', geo: 'Verified' },
]

const geofenceAlerts = [
  {
    severity: 'critical',
    employee: 'Rahul Mehta (Store #342)',
    issue: 'Punching from different location',
    count: '3 violations',
  },
  {
    severity: 'warning',
    employee: 'Neha Desai (Store #456)',
    issue: 'Late punch-in pattern detected',
    count: '12 days',
  },
  {
    severity: 'info',
    employee: 'Ankit Singh (Store #234)',
    issue: 'Working outside scheduled hours',
    count: '2 instances',
  },
]

export default function AttendancePage() {
  const [viewMode, setViewMode] = useState('day')

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Time & Attendance</h1>
        <p className="text-gray-600">Workforce Monitoring & Compliance</p>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="overview">Real-Time Overview</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="stores">Store Performance</TabsTrigger>
          <TabsTrigger value="biometrics">Biometrics</TabsTrigger>
          <TabsTrigger value="leaves">Leave Management</TabsTrigger>
          <TabsTrigger value="geofence">Geo-Fence Monitoring</TabsTrigger>
          <TabsTrigger value="compliance">Compliance</TabsTrigger>
        </TabsList>

        {/* Real-Time Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {attendanceOverview.map((item) => (
              <Card key={item.title} className="p-6 border-border bg-white">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-semibold text-gray-800">{item.title}</h3>
                  <div className="text-gray-600">{item.icon}</div>
                </div>
                <div className="mb-4">
                  <div className="text-3xl font-bold text-black mb-1">{item.value}</div>
                  <p className="text-sm text-gray-600">{item.percentage.toFixed(1)}%</p>
                </div>
                <div className="w-full h-2 bg-blue-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${
                      item.status === 'excellent'
                        ? 'bg-emerald-500'
                        : item.status === 'good'
                          ? 'bg-blue-500'
                          : item.status === 'warning'
                            ? 'bg-amber-500'
                            : 'bg-rose-500'
                    }`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </Card>
            ))}
          </div>

          {/* Daily Attendance Chart */}
          <Card className="p-6 border-border bg-white">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-black">Daily Attendance Trend</h3>
              <div className="flex gap-2">
                {['Day', 'Week', 'Month'].map((mode) => (
                  <Button
                    key={mode}
                    variant={viewMode === mode.toLowerCase() ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setViewMode(mode.toLowerCase())}
                  >
                    {mode}
                  </Button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={dailyAttendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #475569' }} />
                <Legend />
                <Line type="monotone" dataKey="punched" stroke="#3b82f6" strokeWidth={2} name="Punched In" />
                <Line type="monotone" dataKey="onTime" stroke="#10b981" strokeWidth={2} name="On Time" />
                <Line type="monotone" dataKey="late" stroke="#f59e0b" strokeWidth={2} name="Late" />
                <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} name="Absent" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          {/* Live Punch Feed */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Live Punch Feed (Real-time)
            </h3>
            <div className="space-y-2">
              {liveActivityFeed.map((activity, idx) => (
                <div key={idx} className="flex items-center gap-4 p-3 bg-blue-100/30 rounded-lg hover:bg-blue-100/50 transition">
                  <div className="text-xs text-gray-500 min-w-fit">{activity.time}</div>
                  <div className="flex-1">
                    <p className="font-medium text-black text-sm">{activity.name}</p>
                    <p className="text-xs text-gray-600">{activity.action} • {activity.store}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {activity.geo}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="ghost" size="sm" className="w-full mt-4 text-xs text-gray-600">
              Load More Activity
            </Button>
          </Card>

          {/* Today's Snapshot */}
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-4">Today's Snapshot (As of 12:47 PM)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-600 mb-2">Punched In Status</p>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">11,234 / 12,847</span>
                      <span className="text-gray-600 text-sm">87.4%</span>
                    </div>
                    <Progress value={87.4} />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-gray-600 mb-2">Breakdown</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-blue-100/30 p-2 rounded text-center">
                    <p className="text-emerald-400 font-bold">10,456</p>
                    <p className="text-xs text-gray-600">On Time</p>
                  </div>
                  <div className="bg-blue-100/30 p-2 rounded text-center">
                    <p className="text-amber-400 font-bold">778</p>
                    <p className="text-xs text-gray-600">Late</p>
                  </div>
                  <div className="bg-blue-100/30 p-2 rounded text-center">
                    <p className="text-rose-400 font-bold">1,613</p>
                    <p className="text-xs text-gray-600">Absent</p>
                  </div>
                  <div className="bg-blue-100/30 p-2 rounded text-center">
                    <p className="text-blue-400 font-bold">194</p>
                    <p className="text-xs text-gray-600">On Leave</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Pattern Analysis</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="font-medium text-black">Monday Highest Absenteeism</p>
                <p className="text-sm text-gray-600">3.8% above average - Possible weekend carryover effect</p>
              </div>
              <div className="border-l-4 border-amber-500 pl-4 py-2">
                <p className="font-medium text-black">Friday Late Arrivals Spike</p>
                <p className="text-sm text-gray-600">12% late arrivals - Pattern suggests meeting culture on Mondays</p>
              </div>
              <div className="border-l-4 border-rose-500 pl-4 py-2">
                <p className="font-medium text-black">Store #342 Attendance Drop</p>
                <p className="text-sm text-gray-600">3 consecutive weeks below average - Manager escalation needed</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Store Performance Tab */}
        <TabsContent value="stores">
          <Card className="p-6 border-border bg-white overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blue-200">
                  <th className="text-left py-3 px-4 font-semibold text-black">Store</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Attended</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Absent</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Late</th>
                  <th className="text-left py-3 px-4 font-semibold text-black">Compliance</th>
                </tr>
              </thead>
              <tbody>
                {storePerformance.map((store) => (
                  <tr key={store.store} className="border-b border-blue-200 hover:bg-blue-100/30">
                    <td className="py-3 px-4 text-black font-medium">{store.store}</td>
                    <td className="py-3 px-4 text-emerald-400">{store.attended}</td>
                    <td className="py-3 px-4 text-rose-400">{store.absent}</td>
                    <td className="py-3 px-4 text-amber-400">{store.late}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-blue-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${
                              parseFloat(store.compliance) >= 95
                                ? 'bg-emerald-500'
                                : 'bg-blue-500'
                            }`}
                            style={{ width: store.compliance }}
                          />
                        </div>
                        <span className="text-black font-medium text-sm">{store.compliance}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </TabsContent>

        {/* Biometrics Tab */}
        <TabsContent value="biometrics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <KPICard title="Devices Active" value="487" trend={{ direction: 'up', percentage: 5, label: 'MoM' }} status="good" />
            <KPICard title="Biometric Match Rate" value="99.2%" trend={{ direction: 'up', percentage: 0.8, label: 'vs baseline' }} status="excellent" />
            <KPICard title="Failed Attempts" value="34" trend={{ direction: 'down', percentage: 12, label: 'MoM' }} status="good" />
          </div>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Biometric Device Status</h3>
            <div className="space-y-4">
              {[
                { store: 'Store #123 (Mumbai)', devices: 3, status: 'Online', lastSync: '2 min ago' },
                { store: 'Store #456 (Delhi)', devices: 2, status: 'Online', lastSync: '1 min ago' },
                { store: 'Store #789 (Bangalore)', devices: 3, status: 'Online', lastSync: '5 min ago' },
                { store: 'Store #234 (Pune)', devices: 2, status: 'Maintenance', lastSync: '1 hour ago' },
                { store: 'Store #567 (Hyderabad)', devices: 3, status: 'Online', lastSync: '3 min ago' },
              ].map((item, idx) => (
                <div key={idx} className="border border-blue-200 rounded-lg p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-black">{item.store}</p>
                    <p className="text-sm text-gray-600">{item.devices} devices</p>
                  </div>
                  <div className="text-right">
                    <Badge className={item.status === 'Online' ? 'bg-emerald-600' : 'bg-amber-600'}>
                      {item.status}
                    </Badge>
                    <p className="text-xs text-gray-600 mt-1">{item.lastSync}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Fingerprint Recognition Issues</h3>
            <div className="space-y-3">
              <div className="border-l-4 border-amber-500 pl-4 py-2">
                <p className="font-medium text-black">Priya Sharma (Store #234)</p>
                <p className="text-sm text-gray-600">Recurring failed attempts - Scheduled for re-enrollment</p>
              </div>
              <div className="border-l-4 border-blue-500 pl-4 py-2">
                <p className="font-medium text-black">Rajesh Kumar (Store #456)</p>
                <p className="text-sm text-gray-600">Device #2 showing anomalies - Pending calibration</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Leave Management Tab */}
        <TabsContent value="leaves" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <KPICard title="Pending Requests" value="23" trend={{ direction: 'down', percentage: 15, label: 'from peak' }} status="warning" />
            <KPICard title="Approved This Month" value="156" trend={{ direction: 'up', percentage: 8, label: 'MoM' }} status="good" />
            <KPICard title="Avg Approval Time" value="1.2 days" trend={{ direction: 'down', percentage: 20, label: 'vs target' }} status="excellent" />
            <KPICard title="Sick Leave Usage" value="3.2%" trend={{ direction: 'up', percentage: 0.5, label: 'of total' }} status="good" />
          </div>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Pending Leave Approvals</h3>
            <div className="space-y-3">
              {[
                { emp: 'Sarah Khan', type: 'Casual Leave', date: '30 Jan - 31 Jan', days: 2, status: 'Pending' },
                { emp: 'Rajesh Mehta', type: 'Sick Leave', date: '29 Jan', days: 1, status: 'Pending' },
                { emp: 'Priya Sharma', type: 'Earned Leave', date: '5 Feb - 8 Feb', days: 4, status: 'Pending' },
                { emp: 'Vikram Patel', type: 'Casual Leave', date: '1 Feb', days: 1, status: 'Pending' },
                { emp: 'Neha Desai', type: 'Compassionate Leave', date: '29 Jan', days: 1, status: 'Pending' },
              ].map((req, idx) => (
                <div key={idx} className="border border-blue-200 rounded-lg p-4 hover:bg-blue-100/50 transition">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-medium text-black">{req.emp}</p>
                      <p className="text-sm text-gray-600">{req.type}</p>
                    </div>
                    <Badge variant="outline">{req.days}d</Badge>
                  </div>
                  <p className="text-xs text-gray-600 mb-3">{req.date}</p>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="text-xs bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30">Approve</Button>
                    <Button variant="ghost" size="sm" className="text-xs bg-rose-600/20 text-rose-400 hover:bg-rose-600/30">Reject</Button>
                    <Button variant="ghost" size="sm" className="text-xs">View Details</Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Leave Balance Summary</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { type: 'Casual Leave', total: 12, used: 4, balance: 8 },
                { type: 'Sick Leave', total: 6, used: 2, balance: 4 },
                { type: 'Earned Leave', total: 20, used: 8, balance: 12 },
              ].map((leave, idx) => (
                <div key={idx} className="bg-blue-100/30 p-4 rounded-lg">
                  <p className="font-medium text-black mb-3">{leave.type}</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Used</span>
                      <span className="text-black font-semibold">{leave.used}/{leave.total}</span>
                    </div>
                    <Progress value={(leave.used / leave.total) * 100} />
                    <div className="text-right">
                      <span className="text-emerald-400 font-semibold">{leave.balance} remaining</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Geo-Fence Monitoring Tab */}
        <TabsContent value="geofence">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Geo-Fence Violations</h3>
            <div className="space-y-3">
              {geofenceAlerts.map((alert, idx) => (
                <div
                  key={idx}
                  className={`border-l-4 pl-4 py-3 ${
                    alert.severity === 'critical'
                      ? 'border-rose-500 bg-rose-500/5'
                      : alert.severity === 'warning'
                        ? 'border-amber-500 bg-amber-500/5'
                        : 'border-blue-500 bg-blue-500/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium text-black">{alert.employee}</p>
                    <Badge
                      variant={alert.severity === 'critical' ? 'destructive' : 'outline'}
                    >
                      {alert.count}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600">{alert.issue}</p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Compliance Tab */}
        <TabsContent value="compliance">
          <Card className="p-6 border-border bg-white">
            <h3 className="text-lg font-semibold text-black mb-6">Compliance Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-600 mb-4">Policy Adherence</p>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Minimum Hours</span>
                      <span className="text-gray-600 text-sm">98%</span>
                    </div>
                    <Progress value={98} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Break Compliance</span>
                      <span className="text-gray-600 text-sm">92%</span>
                    </div>
                    <Progress value={92} />
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-black font-medium">Overtime Limits</span>
                      <span className="text-gray-600 text-sm">87%</span>
                    </div>
                    <Progress value={87} />
                  </div>
                </div>
              </div>
              <div>
                <p className="text-gray-600 mb-4">Exceptions This Month</p>
                <div className="space-y-2">
                  <div className="bg-blue-100/30 p-3 rounded">
                    <p className="font-medium text-black">Short Shifts</p>
                    <p className="text-sm text-gray-600">34 instances</p>
                  </div>
                  <div className="bg-blue-100/30 p-3 rounded">
                    <p className="font-medium text-black">Missed Breaks</p>
                    <p className="text-sm text-gray-600">12 employees</p>
                  </div>
                  <div className="bg-blue-100/30 p-3 rounded">
                    <p className="font-medium text-black">Overtime Violations</p>
                    <p className="text-sm text-gray-600">8 instances</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
