'use client'

import React, { useState } from 'react'
import {
  Search,
  Bell,
  Calendar,
  MapPin,
  Palette,
  LogOut,
  Settings,
  User,
  AlertCircle,
  CheckCircle,
  Info,
  ChevronDown,
  Sparkles,
  FileText,
  FileSpreadsheet,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import { NotificationItem } from './notification-item'

interface Notification {
  id: number
  type: 'alert' | 'approval' | 'update'
  title: string
  message: string
  icon: typeof AlertCircle
}

export function CommandBar() {
  const [theme, setTheme] = useState('light')
  const [isGenerating, setIsGenerating] = useState(false)
  const [insightGenerated, setInsightGenerated] = useState(false)
  const [aiInsightOpen, setAiInsightOpen] = useState(false)
  const [notifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'alert',
      title: 'Attendance Alert',
      message: 'Store #156: 15% absent today',
      icon: AlertCircle,
    },
    {
      id: 2,
      type: 'approval',
      title: 'Approval Needed',
      message: '23 leave requests pending',
      icon: CheckCircle,
    },
    {
      id: 3,
      type: 'update',
      title: 'Payroll Processed',
      message: '245 employees processed',
      icon: Info,
    },
    {
      id: 4,
      type: 'alert',
      title: 'Geo-fence Violation',
      message: '3 critical violations detected',
      icon: AlertCircle,
    },
    {
      id: 5,
      type: 'approval',
      title: 'Requisition Pending',
      message: 'Store #445 - Sales Assistant',
      icon: CheckCircle,
    },
  ])

  const alertCount = notifications.filter((n) => n.type === 'alert').length
  const approvalCount = notifications.filter((n) => n.type === 'approval').length
  const updateCount = notifications.filter((n) => n.type === 'update').length

  const generateInsight = () => {
    setIsGenerating(true)
    setTimeout(() => {
      setIsGenerating(false)
      setInsightGenerated(true)
    }, 2000)
  }

  const downloadPDF = () => {
    const content = 'AI WORKFORCE INSIGHTS REPORT\nGenerated: ' + new Date().toLocaleString()
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'AI_Workforce_Insights_' + new Date().toISOString().split('T')[0] + '.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const downloadExcel = () => {
    const csvContent = 'AI Workforce Insights Report\nGenerated,' + new Date().toLocaleString()
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'AI_Workforce_Insights_' + new Date().toISOString().split('T')[0] + '.csv'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 z-50 bg-white border-b border-blue-200 h-14 sm:h-16 px-12 sm:px-4 md:px-6 lg:px-6 flex items-center justify-between gap-2 sm:gap-4 shadow-sm transition-all duration-300">
      <div className="flex-1 max-w-xs sm:max-w-sm md:max-w-md">
        <div className="relative">
          <Search className="absolute left-2 sm:left-3 top-1/2 transform -translate-y-1/2 text-blue-600" size={16} />
          <Input type="search" placeholder="Search..." className="pl-8 sm:pl-10 bg-blue-50 border-blue-200 text-blue-900 text-xs sm:text-sm h-8 sm:h-10 placeholder:text-blue-500" />
        </div>
      </div>
      <div className="hidden md:flex items-center gap-2">
        <Dialog open={aiInsightOpen} onOpenChange={setAiInsightOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2 bg-gradient-to-r from-blue-500 to-blue-600 border-blue-600 text-white hover:from-blue-600 hover:to-blue-700 h-8 sm:h-9 text-xs sm:text-sm font-semibold shadow-sm" onClick={() => { setInsightGenerated(false); generateInsight(); }}>
              <Sparkles size={14} className="sm:w-4 sm:h-4" />
              <span>AI Insight</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white border-blue-200">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-blue-900">
                <Sparkles className="w-5 h-5 text-blue-600" />AI Workforce Insights
              </DialogTitle>
              <DialogDescription className="text-blue-600">Generated on {new Date().toLocaleString()}</DialogDescription>
            </DialogHeader>
            {isGenerating ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                <p className="text-blue-700 font-medium">Analyzing workforce data...</p>
              </div>
            ) : insightGenerated ? (
              <div className="space-y-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-50 rounded-lg p-6 border border-blue-200">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">Executive Summary</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-blue-600">Overall Health Score</p>
                      <p className="text-2xl font-bold text-blue-900">87/100</p>
                      <Badge className="mt-1 bg-emerald-500 text-white">Healthy</Badge>
                    </div>
                    <div>
                      <p className="text-sm text-blue-600">Confidence Level</p>
                      <p className="text-2xl font-bold text-blue-900">94%</p>
                      <Badge className="mt-1 bg-blue-500 text-white">High</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-blue-200">
                  <Button onClick={downloadPDF} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white gap-2">
                    <FileText size={16} />Download as PDF
                  </Button>
                  <Button onClick={downloadExcel} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
                    <FileSpreadsheet size={16} />Download as Excel
                  </Button>
                </div>
              </div>
            ) : null}
          </DialogContent>
        </Dialog>
        <Button variant="outline" size="sm" className="gap-2 bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 h-8 sm:h-9 text-xs sm:text-sm">
          <Calendar size={14} className="sm:w-4 sm:h-4" /><span className="hidden lg:inline">Last 30 Days</span>
        </Button>
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <Button variant="ghost" size="icon" className="relative text-blue-700 hover:text-blue-900 hover:bg-blue-100 h-8 w-8 sm:h-10 sm:w-10">
          <Bell size={18} className="sm:w-5 sm:h-5" />
        </Button>
        <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 text-blue-700 hover:text-blue-900 hover:bg-blue-100 px-1 sm:px-2 h-8 sm:h-10">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white text-xs font-bold ring-2 ring-sky-200">RK</div>
        </Button>
      </div>
    </header>
  )
}
