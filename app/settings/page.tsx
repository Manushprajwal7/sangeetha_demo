"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Bell, Lock, Eye, Users, Database, Palette } from "lucide-react";

export default function SettingsPage() {
  const [orgName, setOrgName] = useState("Global Retail Corporation");
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [passwordReset, setPasswordReset] = useState("90");
  const [fiscalYear, setFiscalYear] = useState("apr");
  const [theme, setTheme] = useState("light");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-black mb-2">Settings</h1>
        <p className="text-gray-600">
          System Configuration & Preferences
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-blue-50 border-b border-blue-200">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="users">Users & Roles</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
        </TabsList>

        {/* General Tab */}
        <TabsContent value="general" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4">
              Organization Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Organization Name
                </label>
                <Input
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Organization ID
                </label>
                <Input
                  value="ORG-2024-001"
                  disabled
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Total Stores
                </label>
                <Input
                  value="800+"
                  disabled
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Total Employees
                </label>
                <Input
                  value="12,847"
                  disabled
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Save Changes
              </Button>
            </div>
          </Card>

          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4">
              System Preferences
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Fiscal Year Start
                </label>
                <Select value={fiscalYear} onValueChange={setFiscalYear}>
                  <SelectTrigger className="bg-blue-50 border-blue-200">
                    <SelectValue placeholder="Select month" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="jan">January</SelectItem>
                    <SelectItem value="apr">April (Current)</SelectItem>
                    <SelectItem value="jul">July</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Default Currency
                </label>
                <Input
                  value="INR (₹)"
                  disabled
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Save Changes
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4 flex items-center gap-2">
              <Bell size={20} />
              Notification Preferences
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Critical Alerts",
                  description: "System failures, security issues",
                },
                {
                  label: "Approval Notifications",
                  description: "Pending approvals, requisitions",
                },
                {
                  label: "Payroll Updates",
                  description: "Processing status, exceptions",
                },
                {
                  label: "Compliance Warnings",
                  description: "Document expiry, audits",
                },
                {
                  label: "Attendance Alerts",
                  description: "Anomalies, patterns",
                },
              ].map((notif) => (
                <div
                  key={notif.label}
                  className="flex items-center gap-3 p-3 border border-blue-200 rounded-lg"
                >
                  <input type="checkbox" defaultChecked className="rounded" />
                  <div className="flex-1">
                    <p className="font-medium text-black text-sm">
                      {notif.label}
                    </p>
                    <p className="text-xs text-gray-600">
                      {notif.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <Button className="mt-6 bg-blue-600 hover:bg-blue-700">
              Save Preferences
            </Button>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4 flex items-center gap-2">
              <Lock size={20} />
              Security Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Session Timeout (minutes)
                </label>
                <Input
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Password Reset Frequency (days)
                </label>
                <Input
                  value={passwordReset}
                  onChange={(e) => setPasswordReset(e.target.value)}
                  className="bg-blue-50 border-blue-200"
                />
              </div>
              <div className="flex items-center gap-3 p-3 border border-blue-200 rounded-lg">
                <input type="checkbox" defaultChecked className="rounded" />
                <div className="flex-1">
                  <p className="font-medium text-black text-sm">
                    Two-Factor Authentication
                  </p>
                  <p className="text-xs text-gray-600">
                    Require 2FA for all users
                  </p>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Save Changes
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Users & Roles Tab */}
        <TabsContent value="users">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4 flex items-center gap-2">
              <Users size={20} />
              User Management
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-blue-200">
                    <th className="text-left py-3 px-4 font-semibold text-black">
                      Name
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-black">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-black">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-black">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Rajesh Kumar", role: "Admin", status: "Active" },
                    {
                      name: "Priya Desai",
                      role: "HR Manager",
                      status: "Active",
                    },
                    {
                      name: "Amit Singh",
                      role: "Store Manager",
                      status: "Active",
                    },
                  ].map((user) => (
                    <tr
                      key={user.name}
                      className="border-b border-blue-200 hover:bg-blue-100/30"
                    >
                      <td className="py-3 px-4 text-black font-medium">
                        {user.name}
                      </td>
                      <td className="py-3 px-4 text-black/80">
                        {user.role}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs text-emerald-400">
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button variant="ghost" size="sm" className="text-xs">
                          Edit
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Appearance Tab */}
        <TabsContent value="appearance">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4 flex items-center gap-2">
              <Palette size={20} />
              Appearance Settings
            </h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-black/80 mb-2">
                  Theme
                </label>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="bg-blue-50 border-blue-200">
                    <SelectValue placeholder="Select theme" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="light">Light (Current)</SelectItem>
                    <SelectItem value="auto">Auto</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center gap-3 p-3 border border-blue-200 rounded-lg">
                <input type="checkbox" className="rounded" />
                <div className="flex-1">
                  <p className="font-medium text-black text-sm">
                    High Contrast Mode
                  </p>
                  <p className="text-xs text-gray-600">
                    Improve readability
                  </p>
                </div>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700">
                Save Preferences
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Integrations Tab */}
        <TabsContent value="integrations">
          <Card className="p-6 border-blue-200 bg-white">
            <h3 className="font-semibold text-black mb-4 flex items-center gap-2">
              <Database size={20} />
              Integrations
            </h3>
            <div className="space-y-3">
              {[
                { name: "Accounting Software", status: "Connected" },
                { name: "Email Service", status: "Connected" },
                { name: "SMS Gateway", status: "Connected" },
                { name: "Document Storage", status: "Not Connected" },
              ].map((integration) => (
                <div
                  key={integration.name}
                  className="flex items-center justify-between p-3 border border-blue-200 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-black">
                      {integration.name}
                    </p>
                    <p
                      className={`text-xs ${integration.status === "Connected" ? "text-emerald-400" : "text-gray-600"}`}
                    >
                      {integration.status}
                    </p>
                  </div>
                  <Button variant="outline" size="sm">
                    Configure
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
