"use client";

import { type LucideIcon } from "lucide-react";
import { DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

interface Notification {
  id: number;
  type: "alert" | "approval" | "update";
  title: string;
  message: string;
  icon: LucideIcon;
}

interface NotificationItemProps {
  notif: Notification;
}

export function NotificationItem({ notif }: NotificationItemProps) {
  const Icon = notif.icon;

  return (
    <>
      <div className="px-4 py-3 hover:bg-sky-50 cursor-pointer transition-colors">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex-shrink-0">
            <Icon
              size={18}
              className={
                notif.type === "alert"
                  ? "text-rose-500"
                  : notif.type === "approval"
                    ? "text-amber-500"
                    : "text-sky-500"
              }
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-sky-900">{notif.title}</p>
            <p className="text-xs text-sky-600 mt-1">{notif.message}</p>
          </div>
        </div>
      </div>
      <DropdownMenuSeparator className="bg-sky-200" />
    </>
  );
}
