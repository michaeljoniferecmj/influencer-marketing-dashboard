"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  TrendingUp,
  Users,
  ArrowRight,
  Zap,
  BarChart3,
  PieChart,
  Activity,
  Sparkles,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Link from "next/link";
import { getAllClients } from "@/config/clients";

// === UTILITY ===
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// === MOCK VISUALS ===
// This maps client names to specific mock categories.
// Colors are now pulled directly from config/clients.ts (themeColor).
const CLIENT_META: Record<string, { category: string }> = {
  "Keystone Cosmetics": { category: "Beauty" },
  "Sons UK": { category: "Health" },
  Gtechniq: { category: "Automotive" },
  "Ayu Cosmetics": { category: "Beauty" },
  "Hair Tools": { category: "Professional" },
  Gymrace: { category: "Fitness" },
  "Secret Food Tours": { category: "Travel" },
  "Gold Crush Cocktails": { category: "Beverage" },
  HeadQuarters: { category: "Wellness" },
  "Kingsley & Harper": { category: "Fashion" },
  Cadello: { category: "Beverage" },
};

// Default fallback visual
const DEFAULT_META = { category: "Client" };

// === COMPONENTS ===

// 1. Modern Glass Card Component
const ClientCard = ({
  client,
  index,
}: {
  client: { name: string; slug: string; themeColor?: string; category: string };
  index: number;
}) => {
  // Use config themeColor or default to Indigo if missing
  const themeColor = client.themeColor || "#6366f1";

  const CardContent = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative overflow-hidden rounded-2xl bg-slate-900/50 border border-slate-800 p-6 backdrop-blur-xl transition-all duration-300 hover:border-slate-600 hover:shadow-2xl hover:shadow-indigo-500/10 cursor-pointer h-full"
      style={{
        // subtle glow on hover based on theme color
        ["--theme-color" as any]: themeColor,
      }}
    >
      {/* Gradient Glow Effect on Hover */}
      <div
        className="absolute -inset-1 opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
        style={{
          background: `linear-gradient(to right, ${themeColor}, ${themeColor})`,
        }}
      />

      {/* Card Content */}
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 rounded-xl bg-slate-800/50 border border-slate-700 group-hover:border-[var(--theme-color)] transition-colors duration-300">
            <Sparkles className="w-6 h-6" style={{ color: themeColor }} />
          </div>
          <span
            className={cn(
              "px-3 py-1 text-xs font-medium rounded-full bg-slate-800 border border-slate-700 text-slate-300",
              "group-hover:bg-slate-700 transition-colors"
            )}
          >
            {client.category}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[var(--theme-color)] transition-colors">
          {client.name}
        </h3>
        <p className="text-slate-400 text-sm line-clamp-2">
          View influencer metrics, campaign ROI, and real-time analytics.
        </p>
      </div>
    </motion.div>
  );

  return (
    <Link href={`/${client.slug}`} className="block h-full" target="_blank">
      {CardContent}
    </Link>
  );
};

// === MAIN APP COMPONENT ===
export default function InfluencerDashboard() {
  const [searchQuery, setSearchQuery] = useState("");

  // Merge real client configuration with visuals
  const clientsData = useMemo(() => {
    const realClients = getAllClients();
    return realClients.map((client) => {
      // Find matching meta configuration
      const metaKey = Object.keys(CLIENT_META).find((key) => client.name.includes(key));
      const meta = metaKey ? CLIENT_META[metaKey] : DEFAULT_META;

      return {
        id: client.slug,
        name: client.name,
        slug: client.slug,
        themeColor: client.themeColor, // Source of truth for color
        ...meta,
      };
    });
  }, []);

  // Filter logic
  const filteredClients = useMemo(() => {
    return clientsData.filter(
      (client) =>
        client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        client.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery, clientsData]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-indigo-900/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[10%] -right-[10%] w-[40%] h-[40%] bg-blue-900/20 blur-[100px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[10%] left-[20%] w-[30%] h-[30%] bg-emerald-900/10 blur-[80px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-20">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div className="space-y-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-indigo-400 font-medium tracking-wider text-sm uppercase mb-2"
            >
              <Activity className="w-4 h-4" />
              <span>Live Dashboard</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold text-white tracking-tight"
            >
              Influencer Marketing{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
                Hub
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-slate-400 text-lg max-w-xl"
            >
              Select a client to view their detailed performance metrics, influencer rosters, and
              campaign analytics.
            </motion.p>
          </div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full md:w-96 group"
          >
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Search clients or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-11 pr-4 py-4 bg-slate-900/80 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all shadow-lg shadow-black/20"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <div className="bg-slate-800 rounded px-2 py-1 text-xs text-slate-400 font-medium border border-slate-700">
                CMD + K
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredClients.map((client, index) => (
              <ClientCard key={client.id} client={client} index={index} />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredClients.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="bg-slate-900/50 p-6 rounded-full mb-4">
              <PieChart className="w-12 h-12 text-slate-600" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">No clients found</h3>
            <p className="text-slate-400">Try adjusting your search terms or filters.</p>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="mt-20 pt-8 border-t border-slate-800 flex justify-center items-center text-slate-500 text-sm"
        >
          <p>© 2025 Influencer Marketing Hub. All rights reserved.</p>
        </motion.div>
      </div>
    </div>
  );
}
