'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, ReferralItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, ChevronDown, Grid, List, MoreVertical, 
  UserCheck, Clock, ShieldAlert, Award, Copy, Check, Share2
} from 'lucide-react';

export default function ReferralsPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Sent' | 'Joined' | 'Expired'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recent Activity');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [referrals, setReferrals] = useState<ReferralItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCopied, setIsCopied] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getReferrals();
        setReferrals(data);
      } catch (err) {
        console.error('Failed to load referrals:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCopyLink = () => {
    navigator.clipboard.writeText('https://networkers.com/ref/amitsharma');
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Dynamic filter lists
  const filteredReferrals = referrals.filter(ref => {
    if (activeTab === 'Sent' && ref.status !== 'In Progress') return false;
    if (activeTab === 'Joined' && ref.status !== 'Joined') return false;
    if (activeTab === 'Expired' && ref.status !== 'Expired') return false;

    const matchesSearch = ref.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          ref.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Right sidebar widget for Referrals
  const ReferralsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Referral Overview donut representation */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Referral Overview</h3>
          <div className="relative">
            <select className="h-7 rounded-lg border border-gray-200 bg-gray-50 pl-2 pr-6 text-[10px] font-bold text-gray-700 outline-none hover:border-gray-300 transition-all appearance-none cursor-pointer">
              <option>Last 30 Days</option>
              <option>All Time</option>
            </select>
            <ChevronDown className="absolute right-1.5 top-1/2 -translate-y-1/2 h-3 w-3 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Circular Ring Graphic */}
        <div className="flex justify-center items-center py-4 relative">
          <div className="h-28 w-28 rounded-full border-12 border-gray-100 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border-12 border-t-green-500 border-r-amber-500 border-l-brand border-b-transparent animate-spin-slow pointer-events-none opacity-80" />
            <span className="text-lg font-black text-gray-900 leading-none">58</span>
            <span className="text-[9px] text-gray-450 font-bold mt-1">Total Referrals</span>
          </div>
        </div>

        {/* Legend counters breakdown */}
        <div className="space-y-2 mt-4 text-[10.5px] font-bold text-gray-600">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span>Joined</span>
            </div>
            <span>39.7% (23)</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span>In Progress</span>
            </div>
            <span>29.3% (17)</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brand" />
              <span>Expired</span>
            </div>
            <span>31.0% (18)</span>
          </div>
        </div>
      </div>

      {/* Your Rewards Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm text-center">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Your Rewards</h3>
        
        <div className="flex items-center justify-between gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 bg-brand/5 border border-brand/10 text-brand rounded-lg flex items-center justify-center flex-shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div className="text-left">
              <span className="block text-sm font-black text-gray-955 leading-none">1,850</span>
              <span className="text-[9.5px] text-gray-400 block font-semibold mt-1 leading-none">Total Points Earned</span>
            </div>
          </div>
          <div className="h-8 w-8 bg-amber-50 text-amber-600 border border-amber-100 rounded-full flex items-center justify-center">
            🎁
          </div>
        </div>

        {/* Progress level */}
        <div className="mt-4 text-left">
          <div className="flex justify-between text-[10px] font-bold text-gray-500 mb-1.5">
            <span>Progress to Silver Level</span>
            <span className="text-gray-950">150 pts left</span>
          </div>
          <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-4">
            <div className="bg-brand h-full rounded-full" style={{ width: '85%' }} />
          </div>
        </div>

        <button className="w-full py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer border-0">
          Redeem Rewards
        </button>

        <button className="text-[10px] font-bold text-gray-450 hover:text-brand mt-3 hover:underline cursor-pointer block mx-auto bg-transparent border-0">
          View Reward History
        </button>
      </div>

      {/* How Referrals Work step list */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">How Referrals Work</h3>
        
        <div className="space-y-4">
          {[
            { step: '1', title: 'Invite Friends', desc: 'Invite people from your network using your unique link.' },
            { step: '2', title: 'They Join', desc: 'When they join and complete their profile, you earn points.' },
            { step: '3', title: 'Earn Rewards', desc: 'Redeem your points for exciting rewards and benefits.' }
          ].map((item) => (
            <div key={item.step} className="flex gap-3 text-xs animate-pulse-slow">
              <div className="h-6 w-6 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black text-[10px] flex-shrink-0">
                {item.step}
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-gray-900 leading-snug">{item.title}</h4>
                <p className="text-[10px] text-gray-450 mt-0.5 leading-relaxed font-semibold">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Your Referral Link Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm space-y-3.5">
        <h3 className="text-sm font-black text-gray-900 leading-none">Your Referral Link</h3>

        <div className="relative">
          <input 
            type="text" 
            readOnly
            value="https://networkers.com/ref/amitsharma"
            className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-10 text-xs font-semibold text-gray-500 outline-none select-all"
          />
          <button 
            onClick={handleCopyLink}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-450 hover:text-brand cursor-pointer bg-transparent border-0 p-0"
          >
            {isCopied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>

        <button className="w-full h-9 rounded-lg border border-green-200 hover:bg-green-50 text-green-700 text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-white">
          <Share2 className="h-4 w-4" />
          <span>Share via WhatsApp</span>
        </button>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<ReferralsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title blocks */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Referrals</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Refer, track and earn rewards by helping your network grow.
          </p>
        </div>

        {/* Tab filters navigation bar */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: 'All Referrals' },
            { key: 'Sent', label: 'Sent Referrals' },
            { key: 'Joined', label: 'Joined Referrals' },
            { key: 'Expired', label: 'Expired Referrals' }
          ].map((tab) => {
            const active = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`pb-3 text-xs font-bold relative transition-all cursor-pointer ${
                  active ? 'text-brand' : 'text-gray-400 hover:text-gray-900'
                }`}
              >
                <span>{tab.label}</span>
                {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t" />}
              </button>
            );
          })}
        </div>

        {/* Stats card blocks grid row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Referrals', count: 58, pct: '+ 16%', isUp: true, color: 'text-purple-650' },
            { label: 'Joined', count: 23, pct: '+ 12%', isUp: true, color: 'text-green-755' },
            { label: 'In Progress', count: 17, pct: '+ 8%', isUp: true, color: 'text-amber-655' },
            { label: 'Expired', count: 18, pct: '- 6%', isUp: false, color: 'text-red-655' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">{item.label}</span>
                <span className={`block text-xl font-black mt-2 leading-none ${item.color}`}>{item.count}</span>
              </div>
              <span className={`text-[10px] font-bold mt-2.5 block ${item.isUp ? 'text-green-600' : 'text-red-500'}`}>
                {item.pct} <span className="text-gray-400 font-medium">from last 30 days</span>
              </span>
            </div>
          ))}
        </div>

        {/* Filters control toolbar row */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xs flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-2 flex-1 items-center min-w-0">
            {/* Search Input box */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search referrals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium text-gray-900"
              />
            </div>

            <button className="h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700 transition-colors cursor-pointer bg-white">
              <SlidersHorizontal className="h-4 w-4 text-gray-400" />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Sort selection dropdown */}
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>Recent Activity</option>
                <option>Points (High to Low)</option>
                <option>Name (A-Z)</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            </div>

            {/* Layout Toggles */}
            <div className="flex border border-gray-200 rounded-lg p-0.5 bg-gray-50">
              <button 
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-md cursor-pointer transition-all ${viewMode === 'grid' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-md cursor-pointer transition-all ${viewMode === 'list' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Referrals list wrapper */}
        <div className={`grid gap-4.5 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4.5 flex gap-4 items-center animate-pulse">
                <div className="h-11 w-11 bg-gray-200 rounded-xl flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
                <div className="h-8 bg-gray-200 rounded w-20 flex-shrink-0" />
              </div>
            ))
          ) : filteredReferrals.length > 0 ? (
            filteredReferrals.map((item) => {
              const badgeColors = {
                'Joined': 'bg-green-50 text-green-700 border-green-150',
                'In Progress': 'bg-amber-50 text-amber-700 border-amber-150',
                'Expired': 'bg-red-50 text-red-750 border-red-150'
              }[item.status];

              const IconComponent = {
                'Joined': UserCheck,
                'In Progress': Clock,
                'Expired': ShieldAlert
              }[item.status];

              return (
                <div 
                  key={item.id}
                  className="bg-white border border-gray-200 hover:border-brand/25 rounded-2xl p-4.5 shadow-sm transition-all hover:shadow-xs flex items-center justify-between gap-4 group"
                >
                  
                  <div className="flex gap-4 items-center min-w-0 flex-1">
                    {/* Left avatar text initials */}
                    <div className="h-11 w-11 bg-brand/10 border border-brand/20 text-brand rounded-xl font-black text-base flex items-center justify-center flex-shrink-0">
                      {item.avatarText}
                    </div>

                    {/* Core metadata info */}
                    <div className="min-w-0 flex-1">
                      <h3 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[10.5px] text-gray-500 font-semibold block truncate leading-none mt-1">
                        {item.role}
                      </p>
                      <span className="text-[9.5px] text-gray-400 font-bold block mt-2">Referred on {item.referredDate}</span>
                    </div>
                  </div>

                  {/* Right points details and CTA buttons */}
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      {/* Interactive dynamic status badge with custom Lucide icon */}
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[9px] border inline-flex items-center gap-1 ${badgeColors}`}>
                        <IconComponent className="h-3 w-3" />
                        <span>{item.status}</span>
                      </span>
                      
                      <span className="text-xs font-black text-brand block mt-1.5 whitespace-nowrap">
                        {item.points > 0 ? `+${item.points} Points` : '0 Points'}
                      </span>
                    </div>

                    <button className="h-8 px-3.5 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-xs font-bold transition-all cursor-pointer bg-white">
                      View Details
                    </button>
                    
                    <button className="h-8 w-8 rounded-lg hover:bg-gray-150 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors cursor-pointer bg-white">
                      <MoreVertical className="h-4.5 w-4.5" />
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No referrals found matching the selected filters.
            </div>
          )}
        </div>

        {/* Load More Referrals CTA list button */}
        <button className="w-full mt-2 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 bg-white">
          <span>Load More Referrals</span>
          <ChevronDown className="h-4 w-4" />
        </button>

      </div>
    </AppLayout>
  );
}
