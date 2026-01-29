"use client";

import React, { useState } from "react";
import { SidebarNav } from "@/components/sidebar-nav";
import { CommandBar } from "@/components/command-bar";
import { InsightsPanel } from "@/components/insights-panel";
import { cn } from "@/lib/utils";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [showInsights, setShowInsights] = useState(true);

  return (
    <div className="min-h-screen bg-blue-50/30">
      <CommandBar />
      <SidebarNav />

      {/* Main Content Area */}
      <main className="ml-0 lg:ml-64 mt-14 sm:mt-16 min-h-screen bg-blue-50/30 transition-all duration-300">
        <div className="p-0">{children}</div>
      </main>

      {/* Insights Panel - Hidden on mobile */}
      <div className="hidden xl:block">
        <InsightsPanel />
      </div>
    </div>
  );
}
