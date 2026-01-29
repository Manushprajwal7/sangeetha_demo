"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const riskData = [
  { category: "Flight Risk", high: 67, medium: 145, low: 890 },
  { category: "Performance Risk", high: 89, medium: 456, low: 1234 },
  { category: "Compliance Risk", high: 34, medium: 78, low: 1567 },
];

export function RiskHeatmap() {
  const [selectedCell, setSelectedCell] = useState<{
    category: string;
    level: string;
  } | null>(null);

  return (
    <Card className="bg-white border-blue-200 p-4 sm:p-6 shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-base sm:text-lg font-semibold text-blue-900 mb-4 sm:mb-6">
        Workforce Risk Heatmap
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px]">
          <thead>
            <tr>
              <th className="text-left text-xs font-semibold text-blue-700 pb-3 sm:pb-4 px-2">
                Risk Category
              </th>
              <th className="text-center px-2 pb-3 sm:pb-4">
                <div className="text-xs font-semibold text-blue-700">
                  High Risk
                </div>
              </th>
              <th className="text-center px-2 pb-3 sm:pb-4">
                <div className="text-xs font-semibold text-blue-700">
                  Medium Risk
                </div>
              </th>
              <th className="text-center px-2 pb-3 sm:pb-4">
                <div className="text-xs font-semibold text-blue-700">
                  Low Risk
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {riskData.map((row) => (
              <tr
                key={row.category}
                className="hover:bg-blue-50 transition-colors"
              >
                <td className="text-xs sm:text-sm font-medium text-blue-900 py-2 sm:py-3 px-2">
                  {row.category}
                </td>

                {/* High Risk Cell */}
                <td className="text-center py-2 sm:py-3 px-2">
                  <button
                    onClick={() =>
                      setSelectedCell({ category: row.category, level: "high" })
                    }
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-rose-500 hover:bg-rose-600 transition-colors flex items-center justify-center font-semibold text-white mx-auto text-sm sm:text-base shadow-sm"
                  >
                    {row.high}
                  </button>
                </td>

                {/* Medium Risk Cell */}
                <td className="text-center py-2 sm:py-3 px-2">
                  <button
                    onClick={() =>
                      setSelectedCell({
                        category: row.category,
                        level: "medium",
                      })
                    }
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-amber-500 hover:bg-amber-600 transition-colors flex items-center justify-center font-semibold text-white mx-auto text-sm sm:text-base shadow-sm"
                  >
                    {row.medium}
                  </button>
                </td>

                {/* Low Risk Cell */}
                <td className="text-center py-2 sm:py-3 px-2">
                  <button
                    onClick={() =>
                      setSelectedCell({ category: row.category, level: "low" })
                    }
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded bg-emerald-500 hover:bg-emerald-600 transition-colors flex items-center justify-center font-semibold text-white mx-auto text-sm sm:text-base shadow-sm"
                  >
                    {row.low}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Legend and Risk Factors */}
      <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-blue-200 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <div>
          <h4 className="text-xs font-semibold text-blue-700 mb-3 uppercase">
            Risk Factors
          </h4>
          <ul className="space-y-2 text-xs text-blue-600">
            <li className="flex gap-2">
              <span className="text-blue-400">•</span>
              <span>
                <span className="font-medium text-blue-900">Flight Risk:</span>{" "}
                Tenure {"<"} 6M + low engagement
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400">•</span>
              <span>
                <span className="font-medium text-blue-900">Performance:</span>{" "}
                2+ warnings or PIP
              </span>
            </li>
            <li className="flex gap-2">
              <span className="text-blue-400">•</span>
              <span>
                <span className="font-medium text-blue-900">Compliance:</span>{" "}
                Missing docs or violations
              </span>
            </li>
          </ul>
        </div>

        {selectedCell && (
          <div className="bg-blue-50 border border-blue-200 rounded p-4 shadow-sm">
            <h4 className="text-xs font-semibold text-blue-700 mb-2 uppercase">
              Selected Cell
            </h4>
            <p className="text-sm text-blue-900 mb-2 font-medium">
              {selectedCell.category} -{" "}
              {selectedCell.level === "high"
                ? "HIGH RISK"
                : selectedCell.level === "medium"
                  ? "MEDIUM RISK"
                  : "LOW RISK"}
            </p>
            <p className="text-xs text-blue-600 mb-3">
              Click to view detailed drill-down information for this risk
              category
            </p>
            <button className="w-full text-xs bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition-colors shadow-sm">
              View Details
            </button>
          </div>
        )}
      </div>
    </Card>
  );
}
