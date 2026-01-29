import React from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  trend?: {
    direction: "up" | "down";
    percentage: number;
    label: string;
  };
  subtitle?: string;
  icon?: React.ReactNode;
  status?: "excellent" | "good" | "warning" | "critical";
  footer?: React.ReactNode;
  className?: string;
}

const statusColors = {
  excellent: "border-emerald-300 bg-white",
  good: "border-blue-300 bg-white",
  warning: "border-amber-300 bg-white",
  critical: "border-rose-300 bg-white",
};

const trendColors = {
  up: "text-emerald-600",
  down: "text-rose-600",
};

export function KPICard({
  title,
  value,
  trend,
  subtitle,
  icon,
  status = "good",
  footer,
  className,
}: KPICardProps) {
  return (
    <Card
      className={cn(
        "p-2 sm:p-3 transition-all duration-300 ease-out shadow-sm",
        "hover:shadow-lg hover:shadow-blue-200/50 hover:border-blue-400",
        "hover:scale-[1.02] hover:-translate-y-1",
        statusColors[status],
        className,
      )}
    >
      <div className="flex items-start justify-between mb-1 gap-2">
        <h3 className="text-[10px] font-semibold text-blue-700 flex-1 leading-tight uppercase tracking-wide">
          {title}
        </h3>
        {icon && (
          <div className="text-blue-600 transition-all duration-300 group-hover:scale-110 flex-shrink-0">
            {icon}
          </div>
        )}
      </div>

      <div className="mb-1">
        <div className="text-2xl sm:text-3xl font-bold text-black mb-0.5 transition-colors duration-300 break-words">
          {value}
        </div>
        {subtitle && <p className="text-xs text-blue-600">{subtitle}</p>}
      </div>

      {trend && (
        <div
          className={cn(
            "flex items-center gap-1 text-[10px] mb-1 transition-all duration-300 flex-wrap",
            trendColors[trend.direction],
          )}
        >
          {trend.direction === "up" ? (
            <TrendingUp
              size={12}
              className="animate-bounce flex-shrink-0"
              style={{ animationDelay: "0s" }}
            />
          ) : (
            <TrendingDown size={12} className="flex-shrink-0" />
          )}
          <span className="whitespace-nowrap">
            {trend.direction === "up" ? "↑" : "↓"} {trend.percentage}%{" "}
            {trend.label}
          </span>
        </div>
      )}

      {footer && (
        <div className="border-t border-blue-200 pt-1.5 mt-1.5">{footer}</div>
      )}
    </Card>
  );
}
