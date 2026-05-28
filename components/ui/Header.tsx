'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Home, Users, Briefcase, Calendar, MessageSquare, Bell, ChevronDown } from 'lucide-react';
import React, { useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [searchFocused, setSearchFocused] = useState(false);

  const topNav = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Users, label: "Network", href: "/network" },
    { icon: Briefcase, label: "Jobs/Req.", href: "/requirements" },
    { icon: Calendar, label: "Meetings", href: "/meetings" },
    { icon: MessageSquare, label: "Messages", href: "/messages", badge: 12 },
    { icon: Bell, label: "Notifications", href: "/notifications", badge: 8 },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white shadow-xs">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-6">
        
        {/* Logo and Brand */}
        <div className="flex items-center gap-2 mr-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white font-extrabold text-xl shadow-md transform hover:scale-105 transition-transform">
              N
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-gray-900 leading-none flex items-center">
                NETWORKERS
              </span>
              <span className="text-[9px] text-gray-500 font-semibold tracking-wider uppercase mt-0.5">
                Connect. Refer. Grow Together.
              </span>
            </div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-lg mx-6">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="search"
            placeholder="Search people, businesses, requirements..."
            className={`w-full h-10 rounded-full border bg-gray-50 pl-10 pr-4 text-sm text-gray-900 transition-all outline-none ${
              searchFocused 
                ? 'border-brand bg-white ring-2 ring-brand/10 shadow-sm' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>

        {/* Navigation & Profile */}
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-2 md:flex">
            {topNav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative flex flex-col items-center gap-1 rounded-md px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${
                    active 
                      ? 'text-brand font-bold scale-102' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`h-5 w-5 ${active ? 'text-brand' : 'text-gray-400'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[9px] font-bold text-white ring-2 ring-white">
                      {item.badge}
                    </span>
                  )}
                  {active && (
                    <span className="absolute bottom-[-10px] left-1/2 h-[3px] w-8 -translate-x-1/2 rounded-full bg-brand" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Profile Card */}
          <div className="flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer group">
            <div className="relative h-9 w-9 overflow-hidden rounded-full bg-brand/10 border-2 border-brand/20 group-hover:border-brand/40 transition-all flex items-center justify-center">
              <span className="text-brand font-bold text-sm">AS</span>
              <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
            </div>
            <div className="hidden text-left md:block">
              <div className="flex items-center gap-1">
                <span className="text-sm font-semibold text-gray-900 group-hover:text-brand transition-colors">Amit Sharma</span>
                <ChevronDown className="h-3 w-3 text-gray-500 group-hover:text-brand transition-colors" />
              </div>
              <span className="text-xs text-gray-500 leading-none block">Builder</span>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
