"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  FileText,
  UserPlus,
  Clock,
  DollarSign,
  BarChart3,
  Shield,
  Search,
  Settings,
  HelpCircle,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: Home,
    badge: null,
  },
  {
    label: "Recruitment",
    href: "/recruitment",
    icon: Users,
    badge: "12",
  },
  {
    label: "Requisition",
    href: "/requisition",
    icon: FileText,
    badge: "5",
  },
  {
    label: "Onboarding",
    href: "/onboarding",
    icon: UserPlus,
    badge: "34",
  },
  {
    label: "Time & Attendance",
    href: "/attendance",
    icon: Clock,
    badge: null,
  },
  {
    label: "Payroll",
    href: "/payroll",
    icon: DollarSign,
    badge: null,
  },
  {
    label: "Reports",
    href: "/reports",
    icon: BarChart3,
    badge: null,
  },
  {
    label: "Compliance",
    href: "/compliance",
    icon: Shield,
    badge: "3",
  },
  {
    label: "Directory",
    href: "/directory",
    icon: Search,
    badge: null,
  },

  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
    badge: null,
  },
];

export function SidebarNav({ collapsed: initialCollapsed = false }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-3 left-3 z-50 lg:hidden">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-blue-700 hover:bg-blue-100 bg-white shadow-sm border border-blue-200"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen bg-white border-r border-blue-200 transition-all duration-300 flex flex-col shadow-sm",
          collapsed ? "w-20" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Logo Section */}
        <div className="px-4 py-4 sm:py-6 border-b border-blue-200 mt-14 sm:mt-16 lg:mt-0">
          <div className="flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="HRMS Logo"
              width={collapsed ? 32 : 180}
              height={collapsed ? 32 : 40}
              className="object-contain"
            />
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-1 sm:space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <Link key={item.href} href={item.href}>
                <div
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "relative flex items-center gap-3 px-3 py-2 sm:py-3 rounded-lg transition-all duration-300 ease-out",
                    "text-blue-700 hover:bg-blue-100 hover:text-blue-900 hover:translate-x-1",
                    isActive &&
                      "bg-blue-100 text-blue-900 border-l-2 border-blue-600 shadow-sm",
                  )}
                >
                  <Icon
                    size={18}
                    className={cn(
                      "flex-shrink-0 transition-all duration-300 sm:w-5 sm:h-5",
                      isActive && "scale-110",
                    )}
                  />
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-xs sm:text-sm font-medium">
                        {item.label}
                      </span>
                      {item.badge && (
                        <span className="text-xs bg-rose-500 text-white px-1.5 sm:px-2 py-0.5 rounded-full flex-shrink-0 animate-pulse">
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}
                  {collapsed && item.badge && (
                    <span className="absolute -right-2 -top-2 text-xs bg-rose-500 text-white px-1.5 py-0.5 rounded-full animate-pulse">
                      {item.badge}
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer Items */}
        <div className="px-3 py-4 border-t border-blue-200 space-y-1 sm:space-y-2">
          <Link href="/help">
            <div className="flex items-center gap-3 px-3 py-2 sm:py-3 rounded-lg text-blue-700 hover:bg-blue-100 hover:text-blue-900 transition-all">
              <HelpCircle size={18} className="sm:w-5 sm:h-5" />
              {!collapsed && (
                <span className="text-xs sm:text-sm font-medium">
                  Help & Support
                </span>
              )}
            </div>
          </Link>
        </div>

        {/* Collapse Button - Hidden on mobile */}
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
