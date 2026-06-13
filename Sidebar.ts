'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, BookOpen, Settings, BarChart2 } from 'lucide-react';

const menuItems = [
  { id: 'dash', label: 'Overview', icon: LayoutDashboard },
  { id: 'courses', label: 'Library', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState('dash');

  return (
    <>
      {/* Desktop & Tablet Sidebar wrapper */}
      <aside className="hidden sm:flex flex-col items-center lg:items-start w-20 lg:w-64 min-h-screen bg-[#09090b] border-r border-zinc-800/60 p-4 transition-all duration-300">
        <div className="h-12 flex items-center px-2 mb-8">
          <span className="hidden lg:block text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">
            NEXUS.EDU
          </span>
          <span className="block lg:hidden text-lg font-bold text-purple-400">N</span>
        </div>

        <nav className="w-full space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`relative w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-colors duration-200 z-10 ${
                  isActive ? 'text-purple-400' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="hidden lg:block">{item.label}</span>

                {/* Shared Layout magic pill that slides smoothly when active tab changes */}
                {isActive && (
                  <motion.div
                    layoutId="sidebarActivePill"
                    className="absolute inset-0 bg-purple-500/5 border border-purple-500/10 rounded-xl -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sticky Bottom Navigation Menu Layout */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 h-16 bg-zinc-950/80 backdrop-blur-md border-t border-zinc-800/80 px-6 flex items-center justify-between z-50">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`relative p-2.5 rounded-xl transition-colors ${isActive ? 'text-purple-400' : 'text-zinc-500'}`}
            >
              <Icon className="w-5 h-5" />
              {isActive && (
                <motion.div
                  layoutId="mobileActivePill"
                  className="absolute inset-0 bg-purple-500/10 rounded-xl -z-10"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}