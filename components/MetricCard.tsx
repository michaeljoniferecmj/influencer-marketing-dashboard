"use client";

import { getBenchmarkComparison, formatBenchmarkValue } from "@/config/benchmarks";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number | string;
  format?: "number" | "percentage" | "currency";
  icon?: LucideIcon;
  benchmarkKey?: "engagementRate" | "costPerView" | "costPerEngagement";
  themeColor?: string;
  currency?: "GBP" | "AUD" | "USD" | "EUR";
}

export default function MetricCard({
  title,
  value,
  format = "number",
  icon: Icon,
  benchmarkKey,
  themeColor = "#F97316",
  currency = "GBP",
}: MetricCardProps) {
  // Get currency symbol based on currency code
  const getCurrencySymbol = (curr: string): string => {
    switch (curr) {
      case "AUD":
      case "USD":
        return "$";
      case "EUR":
        return "€";
      case "GBP":
      default:
        return "£";
    }
  };

  const currencySymbol = getCurrencySymbol(currency);

  const formatValue = (val: number | string): string => {
    if (typeof val === "string") return val;

    switch (format) {
      case "percentage":
        return `${val.toFixed(2)}%`;
      case "currency":
        // Build currency prefix (e.g., "AUD $" or just "£" for GBP)
        const currencyPrefix =
          currency === "GBP" ? currencySymbol : `${currency} ${currencySymbol}`;

        // Special handling for Cost Per View to allow 4 decimal places
        if (benchmarkKey === "costPerView" && typeof val === "number") {
          return `${currencyPrefix}${val.toFixed(4)}`;
        }
        // Show more decimal places for small values
        if (typeof val === "number" && val < 0.001 && val > 0) {
          return `${currencyPrefix}${val.toFixed(5)}`;
        }
        if (typeof val === "number" && val < 0.01 && val > 0) {
          return `${currencyPrefix}${val.toFixed(4)}`;
        }
        return `${currencyPrefix}${Number(val).toFixed(2)}`;
      case "number":
      default:
        return val.toLocaleString("en-US");
    }
  };

  // Calculate benchmark comparison if benchmarkKey provided
  const comparison =
    benchmarkKey && typeof value === "number" ? getBenchmarkComparison(benchmarkKey, value) : null;

  // Convert hex to RGB for opacity manipulation
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : { r: 139, g: 92, b: 246 }; // Default purple
  };

  const rgb = hexToRgb(themeColor);
  const lightBg = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08)`; // 8% opacity for soft tint

  return (
    <div className="rounded-lg shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden">
      {/* Two-Tone Design: Top section with theme tint */}
      <div className="px-5 pt-4 pb-3" style={{ backgroundColor: lightBg }}>
        <div className="flex items-start justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-700">{title}</p>
          {Icon && (
            <div style={{ color: themeColor }}>
              <Icon className="w-5 h-5" />
            </div>
          )}
        </div>
      </div>

      {/* Bottom section: White background for the big number */}
      <div className="bg-white px-5 py-4">
        <p className="text-3xl font-bold text-gray-900">{formatValue(value)}</p>

        {comparison && benchmarkKey && (
          <div className="mt-3">
            {comparison.isBetter ? (
              <div
                className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold cursor-help"
                title={`Industry Average: ${formatBenchmarkValue(benchmarkKey)}`}
              >
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="font-bold">{Math.round(comparison.percentageDiff)}%</span>
                <span className="font-normal text-[10px] opacity-80">vs Avg</span>
              </div>
            ) : (
              <p className="text-xs text-gray-500 font-medium">
                Industry avg: {formatBenchmarkValue(benchmarkKey)}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
