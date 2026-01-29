"use client";

import React from "react";
import { Card } from "@/components/ui/card";

interface RegionData {
  name: string;
  employees: number;
  stores: number;
  color: string;
}

const regionData: RegionData[] = [
  { name: "North", employees: 245, stores: 156, color: "#0ea5e9" },
  { name: "South", employees: 1156, stores: 198, color: "#06b6d4" },
  { name: "East", employees: 891, stores: 142, color: "#0284c7" },
  { name: "West", employees: 855, stores: 148, color: "#0369a1" },
];

export function IndiaMap() {
  return (
    <Card className="w-full h-full bg-white border-blue-200 rounded-lg p-4 sm:p-6 flex flex-col shadow-sm hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h3 className="text-base sm:text-lg font-semibold text-blue-900">
          Workforce Distribution
        </h3>
        <div className="flex gap-2 flex-wrap">
          {["By Region", "By Store"].map((label) => (
            <button
              key={label}
              className="px-2 sm:px-3 py-1 text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 rounded border border-blue-200 transition-colors"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center relative min-h-[300px] sm:min-h-[350px]">
        <svg
          viewBox="0 0 400 500"
          className="w-full h-full max-h-96"
          style={{
            filter: "drop-shadow(0 4px 8px rgba(3, 105, 161, 0.15))",
          }}
        >
          {/* Simplified India Map - Regional outline and bubbles */}
          <defs>
            <linearGradient
              id="mapGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="rgba(224, 242, 254, 0.8)" />
              <stop offset="100%" stopColor="rgba(186, 230, 253, 0.6)" />
            </linearGradient>
          </defs>

          {/* Base map shape */}
          <path
            d="M 150 80 L 220 90 L 240 140 L 260 130 L 280 160 L 270 200 L 290 250 L 280 300 L 250 320 L 200 340 L 150 330 L 120 300 L 100 260 L 90 220 L 100 180 L 120 140 L 140 100 Z"
            fill="url(#mapGradient)"
            stroke="rgba(14, 165, 233, 0.4)"
            strokeWidth="2"
          />

          {/* Regional bubbles */}
          {/* North - Top center */}
          <circle
            cx="180"
            cy="110"
            r="45"
            fill={regionData[0].color}
            opacity="0.8"
          />
          <text
            x="180"
            y="110"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs font-bold"
            fill="white"
          >
            {regionData[0].name}
          </text>
          <text
            x="180"
            y="125"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs"
            fill="white"
          >
            {regionData[0].employees.toLocaleString()}
          </text>

          {/* East - Right center */}
          <circle
            cx="270"
            cy="180"
            r="50"
            fill={regionData[2].color}
            opacity="0.8"
          />
          <text
            x="270"
            y="180"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs font-bold"
            fill="white"
          >
            {regionData[2].name}
          </text>
          <text
            x="270"
            y="195"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs"
            fill="white"
          >
            {regionData[2].employees.toLocaleString()}
          </text>

          {/* South - Bottom right */}
          <circle
            cx="220"
            cy="280"
            r="55"
            fill={regionData[1].color}
            opacity="0.8"
          />
          <text
            x="220"
            y="280"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs font-bold"
            fill="white"
          >
            {regionData[1].name}
          </text>
          <text
            x="220"
            y="295"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs"
            fill="white"
          >
            {regionData[1].employees.toLocaleString()}
          </text>

          {/* West - Bottom left */}
          <circle
            cx="100"
            cy="240"
            r="48"
            fill={regionData[3].color}
            opacity="0.8"
          />
          <text
            x="100"
            y="240"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs font-bold"
            fill="white"
          >
            {regionData[3].name}
          </text>
          <text
            x="100"
            y="255"
            textAnchor="middle"
            dy="0.3em"
            className="text-xs"
            fill="white"
          >
            {regionData[3].employees.toLocaleString()}
          </text>
        </svg>
      </div>
    </Card>
  );
}
