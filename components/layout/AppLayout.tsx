'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Header from '../ui/Header';
import { 
  LayoutDashboard, User, Users2, Users, Briefcase, RefreshCw, 
  Calendar, Video, MessageSquare, Compass, Building2, Bookmark, 
  Bell, Settings, Crown, ExternalLink
} from 'lucide-react';

interface SidebarItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  badge?: string | number;
  isNew?: boolean;
}

export default function AppLayout({ 
  children, 
  rightSidebar 
}: { 
  children: React.ReactNode; 
  rightSidebar?: React.ReactNode;
}) {
  const pathname = usePathname();

  const sidebarItems: SidebarItem[] = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/" },
    { icon: User, label: "My Profile", href: "/profile" },
    { icon: Users2, label: "Connections", href: "/connections" },
    { icon: Users, label: "Followers", href: "/followers" },
    { icon: Briefcase, label: "Requirements", href: "/requirements" },
    { icon: RefreshCw, label: "Referrals", href: "/referrals", isNew: true },
    { icon: Calendar, label: "Meetings (10-20-30)", href: "/meetings" },
    { icon: Video, label: "Online Meetings", href: "/online-meetings" },
    { icon: MessageSquare, label: "Messages", href: "/messages", badge: 12 },
    { icon: Compass, label: "Events", href: "/events" },
    { icon: Building2, label: "Companies", href: "/companies" },
    { icon: Bookmark, label: "Saved", href: "/saved" },
    { icon: Bell, label: "Notifications", href: "/notifications", badge: 8 },
    { icon: Settings, label: "Settings", href: "/settings" },
  ];

  return (
    <div className="min-h-screen bg-workspace-bg flex flex-col font-sans antialiased text-gray-900">
      {/* Sticky Top Header */}
      <Header />

      {/* Main Grid Wrapper */}
      <div className="flex-1 max-w-[1440px] w-full mx-auto flex">
        
        {/* Left Sidebar (Charcoal-dark Slate) */}
        <aside className="w-64 bg-sidebar-bg flex flex-col justify-between py-6 px-4 border-r border-gray-800 flex-shrink-0 sticky top-16 h-[calc(100vh-64px)] overflow-y-auto">
          
          {/* Navigation Links */}
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const active = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href));
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all group relative ${
                    active 
                      ? 'bg-brand text-white' 
                      : 'text-gray-400 hover:bg-sidebar-hover hover:text-white'
                  }`}
                >
                  <item.icon className={`h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110 ${
                    active ? 'text-white' : 'text-gray-400 group-hover:text-white'
                  }`} />
                  <span className="flex-1">{item.label}</span>
                  
                  {/* Referral / New Badge */}
                  {item.isNew && (
                    <span className="bg-brand text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">
                      New
                    </span>
                  )}

                  {/* Standard Count Badge */}
                  {item.badge && !active && (
                    <span className="bg-brand text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-5 text-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Upgrade to Premium Card */}
          <div className="mt-8 bg-gradient-to-br from-gray-900 to-black rounded-xl p-4 border border-gray-800 shadow-xl relative overflow-hidden group">
            {/* Top gold accent circle overlay */}
            <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-brand/10 blur-xl group-hover:bg-brand/20 transition-all" />
            
            <div className="flex items-center gap-2 mb-2 relative z-10">
              <Crown className="h-5 w-5 text-yellow-400 fill-yellow-400 animate-bounce" />
              <span className="text-sm font-bold text-white tracking-wide">Upgrade to Premium</span>
            </div>
            
            <p className="text-[11px] text-gray-400 leading-normal mb-4 relative z-10">
              Unlock more features, expand your network and grow your business.
            </p>
            
            <Link 
              href="/premium"
              className="w-full h-9 rounded-lg bg-white hover:bg-gray-100 text-black text-xs font-bold transition-all shadow-md active:scale-98 flex items-center justify-center gap-1.5 relative z-10 cursor-pointer text-center"
            >
              <span>Upgrade Now</span>
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

        </aside>

        {/* Workspace Shell */}
        <main className="flex-1 flex gap-6 p-6 min-w-0">
          
          {/* Main Workspace Column */}
          <div className="flex-1 min-w-0">
            {children}
          </div>

          {/* Optional Right Sidebar Component */}
          {rightSidebar && (
            <aside className="w-80 flex-shrink-0 hidden xl:block space-y-6">
              {rightSidebar}
            </aside>
          )}

        </main>
      </div>
    </div>
  );
}
