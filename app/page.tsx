'use client';

import React from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import { 
  Users, Briefcase, RefreshCw, Star, 
  MapPin, Calendar, Clock, ChevronRight, 
  Plus, UserPlus, Building2, Video, 
  MessageSquare, FileText, CheckCircle2, 
  AlertCircle, XCircle
} from 'lucide-react';

export default function Home() {
  
  // Right Sidebar Widgets for Dashboard Home
  const RightSidebar = () => (
    <div className="space-y-6">
      
      {/* Next Offline Meeting Banner */}
      <div className="bg-[#0d0f12] text-white rounded-xl p-5 border border-gray-800 shadow-lg relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl group-hover:bg-brand/20 transition-all" />
        
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Next Offline Meeting</span>
            <h4 className="text-lg font-black text-white mt-1">10th May 2025</h4>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              Don't miss the opportunity to meet in person and grow your network.
            </p>
          </div>
          <div className="bg-brand/10 p-2.5 rounded-lg border border-brand/20 text-brand">
            <Calendar className="h-6 w-6" />
          </div>
        </div>

        <button className="w-full py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all shadow-md active:scale-98 cursor-pointer text-center block">
          View Meeting Schedule
        </button>
      </div>

      {/* Quick Actions Grid */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3">Quick Actions</h3>
        <div className="grid grid-cols-3 gap-2">
          
          <Link href="/requirements" className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group">
            <div className="h-9 w-9 rounded-full bg-brand/10 text-brand flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Post Req.</span>
          </Link>

          <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <UserPlus className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Refer Person</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Building2 className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Refer Biz</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-green-50 text-green-600 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Calendar className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Book Meeting</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <Video className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Start Meet</span>
          </button>

          <button className="flex flex-col items-center justify-center p-3 rounded-lg border border-gray-100 hover:border-brand/30 hover:bg-brand/5 transition-all text-center group cursor-pointer">
            <div className="h-9 w-9 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center mb-1.5 group-hover:scale-105 transition-transform">
              <MessageSquare className="h-4.5 w-4.5" />
            </div>
            <span className="text-[10px] font-bold text-gray-700 leading-tight">Join Chat</span>
          </button>

        </div>
      </div>

      {/* Recent Referrals Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Recent Referrals</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        <div className="space-y-3">
          
          <div className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-gray-100 last:border-0 last:pb-0">
            <div>
              <div className="flex items-center gap-1 font-bold text-gray-900">
                <span>Pooja Sharma</span>
                <span className="text-gray-400 font-normal">referred to</span>
              </div>
              <span className="text-[11px] text-gray-500 font-medium">ABC Builders Pvt. Ltd.</span>
            </div>
            <span className="flex items-center gap-1 bg-green-50 text-green-700 font-bold text-[10px] px-2 py-0.5 rounded-full">
              <CheckCircle2 className="h-3 w-3" />
              <span>Accepted</span>
            </span>
          </div>

          <div className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-gray-100 last:border-0 last:pb-0">
            <div>
              <div className="flex items-center gap-1 font-bold text-gray-900">
                <span>BuildTech Pvt. Ltd.</span>
                <span className="text-gray-400 font-normal">referred to</span>
              </div>
              <span className="text-[11px] text-gray-500 font-medium">XYZ Infra Projects</span>
            </div>
            <span className="flex items-center gap-1 bg-amber-50 text-amber-700 font-bold text-[10px] px-2 py-0.5 rounded-full">
              <Clock className="h-3 w-3 animate-spin" />
              <span>Pending</span>
            </span>
          </div>

          <div className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-gray-100 last:border-0 last:pb-0">
            <div>
              <div className="flex items-center gap-1 font-bold text-gray-900">
                <span>Rahul Mehta</span>
                <span className="text-gray-400 font-normal">referred to</span>
              </div>
              <span className="text-[11px] text-gray-500 font-medium">BuildWell Developers</span>
            </div>
            <span className="flex items-center gap-1 bg-green-50 text-green-700 font-bold text-[10px] px-2 py-0.5 rounded-full">
              <CheckCircle2 className="h-3 w-3" />
              <span>Accepted</span>
            </span>
          </div>

          <div className="flex items-start justify-between gap-3 text-xs pb-2.5 border-b border-gray-100 last:border-0 last:pb-0">
            <div>
              <div className="flex items-center gap-1 font-bold text-gray-900">
                <span>MEP Contractors</span>
                <span className="text-gray-400 font-normal">referred to</span>
              </div>
              <span className="text-[11px] text-gray-500 font-medium">Skyline Projects</span>
            </div>
            <span className="flex items-center gap-1 bg-red-50 text-red-700 font-bold text-[10px] px-2 py-0.5 rounded-full">
              <XCircle className="h-3 w-3" />
              <span>Rejected</span>
            </span>
          </div>

        </div>
      </div>

      {/* Recommended For You Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Recommended For You</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        <div className="space-y-3.5">
          
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">PM</div>
              <div>
                <h4 className="text-xs font-black text-gray-900">ProMax Engineers</h4>
                <span className="text-[10px] text-gray-500 block leading-tight">MEP Contractor</span>
                <span className="text-[9px] text-gray-400 block leading-tight">Noida, Uttar Pradesh</span>
              </div>
            </div>
            <button className="h-7 px-2.5 rounded-md border border-brand hover:bg-brand/5 text-brand text-[10px] font-bold transition-all cursor-pointer">
              + Connect
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">DC</div>
              <div>
                <h4 className="text-xs font-black text-gray-900">DesignCore Studio</h4>
                <span className="text-[10px] text-gray-500 block leading-tight">Architecture Firm</span>
                <span className="text-[9px] text-gray-400 block leading-tight">Gurgaon, Haryana</span>
              </div>
            </div>
            <button className="h-7 px-2.5 rounded-md border border-brand hover:bg-brand/5 text-brand text-[10px] font-bold transition-all cursor-pointer">
              + Connect
            </button>
          </div>

        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<RightSidebar />}>
      <div className="space-y-6">
        
        {/* Welcome Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs relative overflow-hidden">
          {/* Subtle decoration dots */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full z-0" />
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div>
              <h1 className="text-2xl font-black text-gray-900 flex items-center gap-1.5">
                Welcome back, Amit 👋
              </h1>
              <p className="text-sm text-gray-500 font-medium mt-1">
                Let's grow your network and business together.
              </p>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-4 gap-4 md:gap-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
              <div className="text-center px-1">
                <span className="block text-lg font-black text-gray-900 leading-none">368</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1 block">Connections</span>
              </div>
              <div className="text-center px-1 border-l border-gray-200">
                <span className="block text-lg font-black text-gray-900 leading-none">1.2K</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1 block">Followers</span>
              </div>
              <div className="text-center px-1 border-l border-gray-200">
                <span className="block text-lg font-black text-gray-900 leading-none">23</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1 block">Requirements</span>
              </div>
              <div className="text-center px-1 border-l border-gray-200">
                <span className="block text-lg font-black text-gray-900 leading-none">56</span>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider mt-1 block">Referrals</span>
              </div>
            </div>
          </div>
        </div>

        {/* Active Requirements Board */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-black text-gray-900">Active Requirements</h2>
            <Link href="/requirements" className="text-xs font-bold text-brand hover:underline flex items-center gap-0.5">
              <span>View All</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Requirement Card 1 */}
            <div className="bg-white border border-gray-200 hover:border-brand/40 rounded-xl p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-red-50 text-brand font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Urgent
                  </span>
                  <span className="text-[10px] text-gray-400 font-semibold">2d ago</span>
                </div>
                <h3 className="text-sm font-black text-gray-900 group-hover:text-brand transition-colors line-clamp-1 leading-snug">
                  Looking for Commercial Architect
                </h3>
                <span className="text-[11px] text-gray-400 block mt-1 font-semibold">ABC Builders Pvt. Ltd.</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-2 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" />
                  <span>Gurgaon, Haryana</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold leading-none">Budget</span>
                  <span className="font-extrabold text-gray-800 mt-1 block">₹10 - ₹25 Lakhs</span>
                </div>
                <span className="bg-gray-50 text-gray-600 font-bold px-2 py-1 rounded-md text-[10px] border border-gray-100">
                  5 Referrals
                </span>
              </div>
            </div>

            {/* Requirement Card 2 */}
            <div className="bg-white border border-gray-200 hover:border-brand/40 rounded-xl p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-red-50 text-brand font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Urgent
                  </span>
                  <span className="text-[10px] text-gray-400 font-semibold">1d ago</span>
                </div>
                <h3 className="text-sm font-black text-gray-900 group-hover:text-brand transition-colors line-clamp-1 leading-snug">
                  Need Verified Concrete Contractor
                </h3>
                <span className="text-[11px] text-gray-400 block mt-1 font-semibold">XYZ Infra Projects</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-2 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" />
                  <span>Noida, Uttar Pradesh</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold leading-none">Budget</span>
                  <span className="font-extrabold text-gray-800 mt-1 block">₹15 - ₹40 Lakhs</span>
                </div>
                <span className="bg-gray-50 text-gray-600 font-bold px-2 py-1 rounded-md text-[10px] border border-gray-100">
                  8 Referrals
                </span>
              </div>
            </div>

            {/* Requirement Card 3 */}
            <div className="bg-white border border-gray-200 hover:border-brand/40 rounded-xl p-4.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between group">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-emerald-50 text-emerald-600 font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                    New
                  </span>
                  <span className="text-[10px] text-gray-400 font-semibold">3d ago</span>
                </div>
                <h3 className="text-sm font-black text-gray-900 group-hover:text-brand transition-colors line-clamp-1 leading-snug">
                  Looking for Electrical Engineer
                </h3>
                <span className="text-[11px] text-gray-400 block mt-1 font-semibold">BuildWell Developers</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-2 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-gray-400" />
                  <span>Pune, Maharashtra</span>
                </div>
              </div>
              
              <div className="mt-4 pt-3.5 border-t border-gray-100 flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold leading-none">Budget</span>
                  <span className="font-extrabold text-gray-800 mt-1 block">₹5 - ₹15 Lakhs</span>
                </div>
                <span className="bg-gray-50 text-gray-600 font-bold px-2 py-1 rounded-md text-[10px] border border-gray-100">
                  3 Referrals
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Suggested Connections */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-black text-gray-900">Suggested Connections</h2>
            <Link href="/network" className="text-xs font-bold text-brand hover:underline flex items-center gap-0.5">
              <span>View All</span>
              <ChevronRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
            
            {/* Suggested 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                  RM
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                </div>
                <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">Rohit Malhotra</h3>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">Architect</span>
                <span className="text-[9px] text-gray-400 block mt-1 line-clamp-1 leading-none">Mumbai, MH</span>
              </div>
              <button className="w-full mt-3.5 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer">
                + Connect
              </button>
            </div>

            {/* Suggested 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                  SK
                </div>
                <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">Shree Krishna Infra</h3>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">Contractor</span>
                <span className="text-[9px] text-gray-400 block mt-1 line-clamp-1 leading-none">Delhi, DL</span>
              </div>
              <button className="w-full mt-3.5 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer">
                + Connect
              </button>
            </div>

            {/* Suggested 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                  NV
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                </div>
                <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">Neha Verma</h3>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">Structural Eng.</span>
                <span className="text-[9px] text-gray-400 block mt-1 line-clamp-1 leading-none">Bangalore, KA</span>
              </div>
              <button className="w-full mt-3.5 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer">
                + Connect
              </button>
            </div>

            {/* Suggested 4 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                  BD
                </div>
                <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">BuildDreams Ltd.</h3>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">Developer</span>
                <span className="text-[9px] text-gray-400 block mt-1 line-clamp-1 leading-none">Gurgaon, HR</span>
              </div>
              <button className="w-full mt-3.5 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer">
                + Connect
              </button>
            </div>

            {/* Suggested 5 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group">
              <div className="flex flex-col items-center">
                <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                  VS
                  <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                </div>
                <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">Vivek Singh</h3>
                <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">Interior Designer</span>
                <span className="text-[9px] text-gray-400 block mt-1 line-clamp-1 leading-none">Gurgaon, HR</span>
              </div>
              <button className="w-full mt-3.5 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer">
                + Connect
              </button>
            </div>

          </div>
        </div>

        {/* Upcoming Offline Meetings */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black text-gray-900">Upcoming Offline Meetings (10-20-30)</h2>
              <span className="bg-brand/10 text-brand font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider leading-none">
                Offline Scheduled
              </span>
            </div>
            <button className="text-xs font-bold text-brand hover:underline cursor-pointer">View Calendar</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Meeting Card 1 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-2xs flex gap-4 hover:shadow-md transition-all items-start group">
              <div className="flex-shrink-0 text-center w-12 border border-red-200 rounded-lg overflow-hidden">
                <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-1 tracking-wider leading-none">
                  May
                </div>
                <div className="text-gray-900 font-black text-lg py-1.5 bg-gray-50 leading-none">
                  10
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors leading-tight">
                  10th May 2025
                </h3>
                <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">10:00 AM - 12:00 PM</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1.5 font-medium leading-none">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className="truncate">Hotel The Grand, Gurgaon</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider">
                  With 3 businesses
                </div>
                
                {/* Avatars Stack */}
                <div className="flex items-center -space-x-1.5 mt-2">
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[9px] font-bold text-blue-700">VS</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-[9px] font-bold text-amber-700">NV</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[9px] font-bold text-green-700">RM</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-black text-gray-500">+1</div>
                </div>

                <button className="w-full mt-4 h-8 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            {/* Meeting Card 2 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-2xs flex gap-4 hover:shadow-md transition-all items-start group">
              <div className="flex-shrink-0 text-center w-12 border border-red-200 rounded-lg overflow-hidden">
                <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-1 tracking-wider leading-none">
                  May
                </div>
                <div className="text-gray-900 font-black text-lg py-1.5 bg-gray-50 leading-none">
                  20
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors leading-tight">
                  20th May 2025
                </h3>
                <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">11:00 AM - 01:00 PM</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1.5 font-medium leading-none">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className="truncate">Regus Business Centre, Noida</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider">
                  With 2 businesses
                </div>
                
                {/* Avatars Stack */}
                <div className="flex items-center -space-x-1.5 mt-2">
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[9px] font-bold text-blue-700">SK</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[9px] font-bold text-green-700">PM</div>
                </div>

                <button className="w-full mt-4 h-8 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

            {/* Meeting Card 3 */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-2xs flex gap-4 hover:shadow-md transition-all items-start group">
              <div className="flex-shrink-0 text-center w-12 border border-red-200 rounded-lg overflow-hidden">
                <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-1 tracking-wider leading-none">
                  May
                </div>
                <div className="text-gray-900 font-black text-lg py-1.5 bg-gray-50 leading-none">
                  30
                </div>
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors leading-tight">
                  30th May 2025
                </h3>
                <span className="text-[10px] text-gray-400 block font-semibold mt-0.5">10:30 AM - 12:30 PM</span>
                <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1.5 font-medium leading-none">
                  <MapPin className="h-3 w-3 text-gray-400" />
                  <span className="truncate">The Leela, Mumbai</span>
                </div>
                <div className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-wider">
                  With 4 businesses
                </div>
                
                {/* Avatars Stack */}
                <div className="flex items-center -space-x-1.5 mt-2">
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-blue-100 flex items-center justify-center text-[9px] font-bold text-blue-700">RM</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-amber-100 flex items-center justify-center text-[9px] font-bold text-amber-700">BD</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-[9px] font-bold text-green-700">NV</div>
                  <div className="h-6 w-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-black text-gray-500">+2</div>
                </div>

                <button className="w-full mt-4 h-8 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer">
                  View Details
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </AppLayout>
  );
}
