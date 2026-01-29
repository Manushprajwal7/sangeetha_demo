'use client'

import React from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Zap, TrendingUp, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

export function AIAuditPanel() {
  return (
    <Card className="bg-card border-border overflow-hidden">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-semibold text-foreground">AI Audit Intelligence</h3>
          </div>
          <div className="text-xs text-muted-foreground">
            <div>Generated: Today, 9:47 AM</div>
            <div className="text-amber-400">Confidence: 94%</div>
          </div>
        </div>

        {/* Overall Verdict */}
        <div className="bg-muted border border-slate-700 rounded-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-semibold text-foreground/80">OVERALL VERDICT</h4>
            <Badge className="bg-emerald-500 text-white">HEALTHY</Badge>
          </div>

          {/* Gauge visualization */}
          <div className="flex items-center gap-4">
            <div className="relative w-24 h-24">
              <svg className="w-full h-full" viewBox="0 0 100 100">
                {/* Background gauge */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="hsl(var(--border))"
                  strokeWidth="8"
                  strokeDasharray="251.2"
                  strokeDashoffset="0"
                />
                {/* Progress gauge */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="8"
                  strokeDasharray={`${(87 / 100) * 251.2} 251.2`}
                  strokeDashoffset="0"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-400">87</span>
              </div>
            </div>

            <div className="flex-1">
              <p className="text-sm text-foreground/80 leading-relaxed">
                Your organization demonstrates strong operational health with minor compliance gaps requiring attention.
              </p>
            </div>
          </div>
        </div>

        {/* Key Insights */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground/80 mb-3">KEY INSIGHTS</h4>
          <div className="space-y-2">
            <InsightItem
              icon={<CheckCircle className="w-4 h-4" />}
              color="emerald"
              title="Attendance compliance 3.2% above target"
            />
            <InsightItem
              icon={<CheckCircle className="w-4 h-4" />}
              color="emerald"
              title="Payroll efficiency improved 1.8% this quarter"
            />
            <InsightItem
              icon={<AlertTriangle className="w-4 h-4" />}
              color="amber"
              title="23 stores show late punch-in patterns"
            />
            <InsightItem
              icon={<AlertTriangle className="w-4 h-4" />}
              color="amber"
              title="Compliance document renewal overdue: 47 emp"
            />
            <InsightItem
              icon={<AlertTriangle className="w-4 h-4" />}
              color="rose"
              title="3 critical geo-fence violations require investigation"
            />
          </div>
        </div>

        {/* Recommended Actions */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-foreground/80 mb-3">RECOMMENDED ACTIONS (AI-Generated)</h4>
          <div className="space-y-3">
            <ActionCard
              number="1"
              icon="🎯"
              title="Address Store #342 Attendance"
              details={['15% below average for 3 consecutive weeks', 'Suggested: Manager 1:1, incentive review']}
              priority="Priority"
            />
            <ActionCard
              number="2"
              icon="📄"
              title="Compliance Sweep: 47 Employees"
              details={['Documents expiring within 7 days', 'Auto-generated reminder emails queued']}
              priority="Urgent"
            />
            <ActionCard
              number="3"
              icon="🔍"
              title="Investigation Required: Geo-fence Alerts"
              details={['3 employees with repeated violations', 'Pattern: Same location, different times']}
              priority="Critical"
            />
          </div>
        </div>

        {/* Predictive Alerts */}
        <div className="bg-muted border border-slate-700 rounded-lg p-4 mb-6">
          <h4 className="text-sm font-semibold text-foreground/80 mb-3">PREDICTIVE ALERTS</h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="text-rose-400">●</span>
              <span className="text-foreground/80">67 employees at high flight risk (next 90d)</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-amber-400">●</span>
              <span className="text-foreground/80">Payroll will exceed budget by 1.2L in Feb</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-amber-400">●</span>
              <span className="text-foreground/80">12 requisitions likely to miss SLA</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <Button className="flex-1 bg-blue-600 hover:bg-blue-700">View Full Report</Button>
          <Button variant="outline" className="flex-1 bg-transparent">
            Schedule Weekly Digest
          </Button>
        </div>
      </div>
    </Card>
  )
}

function InsightItem({ icon, color, title }: { icon: React.ReactNode; color: string; title: string }) {
  const colorMap = {
    emerald: 'text-emerald-400',
    amber: 'text-amber-400',
    rose: 'text-rose-400',
  }

  return (
    <div className="flex items-start gap-2">
      <div className={`mt-0.5 ${colorMap[color as keyof typeof colorMap]}`}>{icon}</div>
      <span className="text-sm text-foreground/80">{title}</span>
    </div>
  )
}

function ActionCard({
  number,
  icon,
  title,
  details,
  priority,
}: {
  number: string
  icon: string
  title: string
  details: string[]
  priority: string
}) {
  const priorityColor =
    priority === 'Critical' ? 'bg-rose-900 text-rose-300' : priority === 'Urgent' ? 'bg-amber-900 text-amber-300' : 'bg-blue-900 text-blue-300'

  return (
    <div className="bg-muted border border-slate-700 rounded p-3">
      <div className="flex items-start gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{icon}</span>
          <div>
            <h5 className="text-sm font-semibold text-foreground">
              {number}. {title}
            </h5>
            <Badge className={`mt-1 ${priorityColor} text-xs py-0`}>{priority}</Badge>
          </div>
        </div>
      </div>
      <div className="ml-9 space-y-1">
        {details.map((detail, idx) => (
          <p key={idx} className="text-xs text-muted-foreground">
            • {detail}
          </p>
        ))}
      </div>
    </div>
  )
}
