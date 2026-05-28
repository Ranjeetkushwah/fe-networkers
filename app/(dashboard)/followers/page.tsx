'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, FollowerItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, ChevronDown, Grid, List, MoreVertical, MessageSquare,
  Users2, UserCheck, Eye, TrendingUp, Plus, ArrowUpRight, ChevronRight, UserPlus
} from 'lucide-react';

export default function FollowersPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Recent' | 'Engaged'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recently Added');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [followers, setFollowers] = useState<FollowerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dynamic data from mock API
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getFollowers();
        setFollowers(data);
      } catch (err) {
        console.error('Failed to load followers:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtering based on tab, search query
  const filteredFollowers = followers.filter(follower => {
    if (activeTab === 'Recent' && follower.followedTime.includes('weeks')) return false;
    if (activeTab === 'Engaged' && follower.mutualConnections < 10) return false;
    
    const matchesSearch = follower.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          follower.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (follower.company && follower.company.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  // Sorting
  const sortedFollowers = [...filteredFollowers].sort((a, b) => {
    if (sortBy === 'Name (A-Z)') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'Most Engaged') {
      return b.mutualConnections - a.mutualConnections;
    }
    // Default: 'Recently Added' (using id or index order as proxy)
    return Number(a.id) - Number(b.id);
  });

  // Right sidebar widget for Followers
  const FollowersRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Audience Insights donut representation */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">Audience Insights</h3>
        
        {/* Donut representation */}
        <div className="flex justify-center items-center py-3 relative">
          <div className="h-28 w-28 rounded-full border-12 border-gray-100 flex flex-col items-center justify-center relative">
            <div className="absolute inset-0 rounded-full border-12 border-t-red-650 border-r-blue-500 border-l-green-500 border-b-amber-500 animate-spin-slow pointer-events-none opacity-85" />
            <span className="text-base font-black text-gray-900 leading-none">1.2K</span>
            <span className="text-[9.5px] text-gray-450 font-bold mt-1">Followers</span>
          </div>
        </div>

        {/* Legend counters list */}
        <div className="space-y-2 mt-4 text-[10.5px] font-bold text-gray-600">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-600" />
              <span>Builders</span>
            </div>
            <span>38%</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              <span>Architects</span>
            </div>
            <span>24%</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              <span>Contractors</span>
            </div>
            <span>18%</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-500" />
              <span>Engineers</span>
            </div>
            <span>12%</span>
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-gray-400" />
              <span>Others</span>
            </div>
            <span>8%</span>
          </div>
        </div>
      </div>

      {/* Top Locations Ranking bar list */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Top Locations</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {[
            { name: 'Gurugram, HR', pct: 32 },
            { name: 'Delhi, DL', pct: 18 },
            { name: 'Mumbai, MH', pct: 15 },
            { name: 'Bangalore, KA', pct: 12 },
            { name: 'Pune, MH', pct: 8 }
          ].map((loc, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between font-bold text-gray-700 mb-1">
                <span>{loc.name}</span>
                <span className="text-gray-400">{loc.pct}%</span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-brand h-full rounded-full" style={{ width: `${loc.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Follower Activity Logs */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Follower Activity</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5 text-xs font-bold text-gray-700">
          {[
            { label: 'Profile views from followers', count: '8.4K' },
            { label: 'Likes on your posts', count: '2.1K' },
            { label: 'Comments on your posts', count: '680' },
            { label: 'Shares of your posts', count: '320' }
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-center py-0.5 border-b border-gray-50 last:border-0 last:pb-0">
              <span className="text-gray-600 font-medium leading-tight">{item.label}</span>
              <span className="text-gray-900 text-xs font-black">{item.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grow Suggestions widgets list */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3.5">Grow Your Audience</h3>
        
        <div className="space-y-3 text-xs font-bold text-gray-700">
          {[
            { label: 'Invite Connections', desc: 'Invite your contacts to follow you' },
            { label: 'Share Your Profile', desc: 'Share your profile link' },
            { label: 'Create Engaging Content', desc: 'Post updates to attract more followers' }
          ].map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between text-left py-0.5 hover:text-brand transition-colors cursor-pointer text-gray-700">
              <div>
                <span className="block leading-none">{item.label}</span>
                <span className="text-[9.5px] text-gray-450 font-semibold block mt-1 leading-none">{item.desc}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<FollowersRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title elements */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Followers</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            See who follows you and track your audience engagement.
          </p>
        </div>

        {/* Categories navigation tabs */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: `All Followers (${isLoading ? '...' : followers.length})` },
            { key: 'Recent', label: 'Recent Followers' },
            { key: 'Engaged', label: 'Top Engaged' }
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
            { label: 'Total Followers', count: '1.2K', pct: '+ 18%', color: 'text-purple-650' },
            { label: 'New This Month', count: '156', pct: '+ 12%', color: 'text-green-755' },
            { label: 'Profile Views', count: '8.4K', pct: '+ 22%', color: 'text-blue-655' },
            { label: 'Engagement Rate', count: '4.6%', pct: '+ 8%', color: 'text-amber-655' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">{item.label}</span>
                <span className="block text-xl font-black mt-2 leading-none text-gray-900">{item.count}</span>
              </div>
              <span className="text-[10px] font-bold mt-2.5 block text-green-600">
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
                placeholder="Search followers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium text-gray-900"
              />
            </div>

            <button className="h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700 transition-colors cursor-pointer">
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
                <option>Recently Added</option>
                <option>Most Engaged</option>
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

        {/* Dynamic Followers Grid/List Feed */}
        <div className={`grid gap-4.5 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: viewMode === 'grid' ? 6 : 4 }).map((_, idx) => (
              <div 
                key={idx} 
                className={`bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm animate-pulse flex items-center justify-between gap-4 ${viewMode === 'grid' ? 'h-32' : 'h-20'}`}
              >
                <div className="flex gap-4 items-center flex-1">
                  <div className="h-11 w-11 bg-gray-150 rounded-xl flex-shrink-0" />
                  <div className="space-y-2 flex-1">
                    <div className="h-3.5 bg-gray-150 rounded w-1/3" />
                    <div className="h-2.5 bg-gray-150 rounded w-1/2" />
                    <div className="h-2 bg-gray-100 rounded w-1/4" />
                  </div>
                </div>
                <div className="h-8 bg-gray-150 rounded w-24 flex-shrink-0" />
              </div>
            ))
          ) : sortedFollowers.length > 0 ? (
            sortedFollowers.map((follower) => (
              <div 
                key={follower.id}
                className="bg-white border border-gray-200 hover:border-brand/25 rounded-2xl p-4.5 shadow-sm transition-all hover:shadow-xs flex items-center justify-between gap-4 group"
              >
                
                <div className="flex gap-4 items-center min-w-0 flex-1">
                  {/* Avatar text initials */}
                  <div className="h-11 w-11 bg-brand/10 border border-brand/20 text-brand rounded-xl font-black text-base flex items-center justify-center flex-shrink-0 relative">
                    {follower.avatarText}
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border border-white" />
                  </div>

                  {/* Followers descriptive details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                        {follower.name}
                      </h3>
                      {follower.isVerified && (
                        <UserCheck className="h-3.5 w-3.5 text-green-600 flex-shrink-0 fill-green-50" />
                      )}
                    </div>

                    <p className="text-[10.5px] text-gray-500 font-semibold block truncate leading-none mt-1">
                      {follower.role} {follower.company ? `at ${follower.company}` : ''}
                    </p>

                    <div className="flex items-center gap-1.5 mt-2">
                      {/* Facepile avatars stacks */}
                      <div className="flex items-center -space-x-1.5 flex-shrink-0">
                        <div className="h-5 w-5 rounded-full border border-white bg-blue-100 text-[7px] font-black text-blue-700 flex items-center justify-center">NV</div>
                        <div className="h-5 w-5 rounded-full border border-white bg-green-100 text-[7px] font-black text-green-700 flex items-center justify-center">RM</div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap">
                        {follower.mutualConnections} mutual connections
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right message controls */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <span className="text-[9.5px] text-gray-450 font-bold block">Followed you</span>
                    <span className="text-[10px] text-gray-800 font-black block mt-0.5 whitespace-nowrap">{follower.followedTime}</span>
                  </div>

                  <button className="h-8 px-4 rounded-lg border border-brand text-brand hover:bg-brand hover:text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-white">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Message</span>
                  </button>
                  
                  <button className="h-8 w-8 rounded-lg hover:bg-gray-150 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors cursor-pointer bg-white">
                    <MoreVertical className="h-4.5 w-4.5" />
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No followers match your search parameters.
            </div>
          )}
        </div>

        {/* Load More Followers dropdown button */}
        <button className="w-full mt-2 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 bg-white">
          <span>Load More Followers</span>
          <ChevronDown className="h-4 w-4" />
        </button>

      </div>
    </AppLayout>
  );
}
