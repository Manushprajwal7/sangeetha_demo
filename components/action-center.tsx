"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, ArrowRight } from "lucide-react";

export function ActionCenter() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="bg-white border-blue-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-blue-900">
              Pending Approvals
            </h3>
            <Badge className="bg-rose-500 text-white">47</Badge>
          </div>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-blue-100 p-1">
              <TabsTrigger
                value="all"
                className="text-xs data-[state=active]:bg-white"
              >
                All
              </TabsTrigger>
              <TabsTrigger
                value="leave"
                className="text-xs data-[state=active]:bg-white"
              >
                Leave
              </TabsTrigger>
              <TabsTrigger
                value="reqs"
                className="text-xs data-[state=active]:bg-white"
              >
                Reqs
              </TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="mt-3 space-y-3">
              <ApprovalItem
                emoji="🏖️"
                title="Leave Requests"
                count="23"
                items={["Priya Sharma - 10-12 Jan • 3 days"]}
              />
              <ApprovalItem
                emoji="📋"
                title="Requisitions"
                count="18"
                items={["Store #445 - Sales Asst (High Priority)"]}
              />
              <ApprovalItem
                emoji="💰"
                title="Expense Claims"
                count="6"
                items={["Multiple pending claims"]}
              />
            </TabsContent>
            <TabsContent value="leave" className="mt-3 space-y-3">
              <ApprovalItem
                emoji="🏖️"
                title="Leave Requests"
                count="23"
                items={["Priya Sharma - 3 days", "Rajesh Kumar - 2 days"]}
              />
            </TabsContent>
            <TabsContent value="reqs" className="mt-3 space-y-3">
              <ApprovalItem
                emoji="📋"
                title="Requisitions"
                count="18"
                items={["Store #445 - Sales Asst", "Store #234 - Manager"]}
              />
            </TabsContent>
          </Tabs>
          <Button
            variant="outline"
            className="w-full mt-4 text-xs bg-white border-blue-300 hover:bg-blue-100"
            size="sm"
          >
            View All <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </div>
      </Card>

      <Card className="bg-white border-blue-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-blue-900">Onboarding</h3>
            <Badge className="bg-blue-600 text-white">34</Badge>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs text-blue-600 mb-2">In Progress (34)</p>
              <div className="space-y-3">
                <OnboardingItem
                  name="Rajesh Kumar"
                  progress={85}
                  store="Store #123"
                  role="Sales"
                  started="22 Jan"
                />
                <OnboardingItem
                  name="Anjali Verma"
                  progress={60}
                  store="Store #456"
                  role="Cashier"
                  started="25 Jan"
                />
              </div>
            </div>
            <div className="pt-3 border-t border-blue-200 space-y-1">
              <p className="text-xs text-blue-600">
                Completed This Week:{" "}
                <span className="text-blue-900 font-semibold">12</span>
              </p>
              <p className="text-xs text-blue-600">
                Avg Time:{" "}
                <span className="text-blue-900 font-semibold">4.2 days</span>
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full mt-4 text-xs bg-white border-blue-300 hover:bg-blue-100"
            size="sm"
          >
            View All Active <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </div>
      </Card>

      <Card className="bg-white border-blue-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-blue-900">
              Critical Tasks
            </h3>
            <Badge className="bg-amber-500 text-white">12</Badge>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-amber-600 mb-2">
                Due Today (3)
              </p>
              <div className="space-y-2">
                <TaskItem
                  icon="⚠️"
                  title="Payroll Review"
                  detail="Store cluster: North"
                />
                <TaskItem
                  icon="📄"
                  title="Compliance Audit"
                  detail="Stores: 23 pending"
                />
                <TaskItem
                  icon="🔍"
                  title="Interview Schedule"
                  detail="5 candidates today"
                />
              </div>
            </div>
            <div className="pt-3 border-t border-blue-200">
              <p className="text-xs font-semibold text-rose-600 mb-2">
                Overdue (2)
              </p>
              <div className="space-y-2">
                <TaskItem
                  icon="📋"
                  title="Performance Reviews"
                  detail="2 pending"
                />
                <TaskItem
                  icon="🎓"
                  title="Training Completion"
                  detail="5 pending"
                />
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full mt-4 text-xs bg-white border-blue-300 hover:bg-blue-100"
            size="sm"
          >
            View All <ArrowRight className="w-3 h-3 ml-2" />
          </Button>
        </div>
      </Card>

      <Card className="bg-white border-blue-200 shadow-sm hover:shadow-md transition-shadow">
        <div className="p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-4">
            Quick Actions
          </h3>
          <div className="space-y-2">
            <QuickActionButton icon={Plus} label="Add New Employee" />
            <QuickActionButton icon={Plus} label="Create Requisition" />
            <QuickActionButton icon={Plus} label="Generate Report" />
            <QuickActionButton icon={Plus} label="Schedule Interview" />
            <QuickActionButton icon={Plus} label="Run Payroll" />
            <QuickActionButton icon={Plus} label="Bulk Communication" />
          </div>
        </div>
      </Card>
    </div>
  );
}

function ApprovalItem({
  emoji,
  title,
  count,
  items,
}: {
  emoji: string;
  title: string;
  count: string;
  items: string[];
}) {
  return (
    <div className="bg-white rounded p-2 border border-blue-100">
      <div className="flex items-center gap-2 mb-2">
        <span className="text-lg">{emoji}</span>
        <div className="flex-1">
          <p className="text-xs font-semibold text-blue-900">{title}</p>
          <p className="text-xs text-blue-600">({count})</p>
        </div>
      </div>
      {items.map((item, idx) => (
        <p key={idx} className="text-xs text-blue-600 mb-1">
          • {item}
        </p>
      ))}
    </div>
  );
}

function OnboardingItem({
  name,
  progress,
  store,
  role,
  started,
}: {
  name: string;
  progress: number;
  store: string;
  role: string;
  started: string;
}) {
  return (
    <div className="bg-white rounded p-2 border border-blue-100">
      <p className="text-xs font-semibold text-blue-900 mb-1">{name}</p>
      <div className="w-full bg-sky-200 rounded-full h-1.5 mb-1">
        <div
          className="bg-blue-600 h-1.5 rounded-full transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-blue-600">
        <span>
          {store} • {role}
        </span>
        <span>{progress}%</span>
      </div>
      <p className="text-xs text-blue-500 mt-1">Started: {started}</p>
    </div>
  );
}

function TaskItem({
  icon,
  title,
  detail,
}: {
  icon: string;
  title: string;
  detail: string;
}) {
  return (
    <div className="bg-white rounded p-2 flex gap-2 border border-blue-100">
      <span className="text-lg">{icon}</span>
      <div className="flex-1">
        <p className="text-xs font-semibold text-blue-900">{title}</p>
        <p className="text-xs text-blue-600">{detail}</p>
      </div>
    </div>
  );
}

function QuickActionButton({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Button
      variant="outline"
      className="w-full justify-start h-8 text-xs bg-white hover:bg-blue-100 border-blue-200 text-blue-700"
    >
      <Icon className="w-4 h-4 mr-2" />
      {label}
    </Button>
  );
}
