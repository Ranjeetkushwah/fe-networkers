'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import { api, ConnectionRequest, FollowerItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, MapPin, Users2, 
  MessageSquare, ThumbsUp, Share2, Eye, 
  Check, X, ChevronRight, Plus, 
  Briefcase, CheckCircle2, Circle
} from 'lucide-react';

export default function NetworkPage() {
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'connections' | 'pending' | 'sent' | 'blocked'>('all');
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [connectionRequests, setConnectionRequests] = useState<ConnectionRequest[]>([]);
  const [suggestions, setSuggestions] = useState<FollowerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const subTabs = [
    { id: 'all', label: 'All People' },
    { id: 'connections', label: 'My Connections' },
    { id: 'pending', label: 'Pending Requests', count: isLoading ? 0 : connectionRequests.length },
    { id: 'sent', label: 'Sent Requests' },
    { id: 'blocked', label: 'Blocked' },
  ] as const;

  // Fetch connection requests and suggested people on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [requestsData, suggestionsData] = await Promise.all([
          api.getConnectionRequests(),
          api.getFollowers() // Using followers as proxy for suggestions in this view
        ]);
        setConnectionRequests(requestsData);
        setSuggestions(suggestionsData);
      } catch (err) {
        console.error('Failed to load network data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleAcceptRequest = (id: number) => {
    setConnectionRequests(prev => prev.filter(req => req.id !== id));
  };

  const handleRejectRequest = (id: number) => {
    setConnectionRequests(prev => prev.filter(req => req.id !== id));
  };

  // Filtered suggested list matching
  const filteredSuggestions = suggestions.filter(sug => {
    const matchesSearch = sug.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          sug.role.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (sug.company && sug.company.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  // Right Sidebar for Network Page
  const RightSidebar = () => (
    <div className="space-y-6">
      
      {/* Grow Your Network Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-2">Grow Your Network</h3>
        
        <div className="flex justify-between items-center text-xs font-extrabold text-gray-800 mb-1.5">
          <span>68% Complete</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-gray-100 rounded-full h-1.5 mb-4">
          <div className="bg-brand h-1.5 rounded-full" style={{ width: '68%' }} />
        </div>

        {/* Checklist */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <CheckCircle2 className="h-4.5 w-4.5 text-green-500 fill-green-50 animate-pulse" />
            <span className="line-through text-gray-400 font-medium">Complete your profile</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <CheckCircle2 className="h-4.5 w-4.5 text-green-500 fill-green-50" />
            <span className="line-through text-gray-400 font-medium">Connect with 10 people</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <Circle className="h-4.5 w-4.5 text-gray-300" />
            <span className="text-gray-700">Attend an offline meeting</span>
          </div>
        </div>

        <button className="w-full mt-4 py-2 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
          View Progress
        </button>
      </div>

      {/* Connection Requests Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Connection Requests</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        
        {isLoading ? (
          <div className="animate-pulse space-y-2.5">
            <div className="h-4 bg-gray-150 rounded w-2/3" />
            <div className="h-4 bg-gray-150 rounded w-1/2" />
          </div>
        ) : connectionRequests.length > 0 ? (
          <div className="space-y-3">
            {connectionRequests.map((req) => (
              <div key={req.id} className="flex items-center justify-between gap-2 pb-2.5 border-b border-gray-100 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <h4 className="text-xs font-black text-gray-900 truncate leading-snug">{req.name}</h4>
                  <span className="text-[10px] text-gray-500 block truncate leading-tight">{req.title}</span>
                  <span className="text-[9px] text-gray-400 block leading-tight">{req.mutuals} mutual connections</span>
                </div>
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button 
                    onClick={() => handleAcceptRequest(req.id)}
                    className="h-7 w-7 rounded-md bg-green-50 text-green-600 hover:bg-green-100 flex items-center justify-center border border-green-200 transition-colors cursor-pointer border-0"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => handleRejectRequest(req.id)}
                    className="h-7 w-7 rounded-md bg-red-50 text-red-600 hover:bg-red-100 flex items-center justify-center border border-red-200 transition-colors cursor-pointer border-0"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-gray-400 py-2 text-center">No pending requests</p>
        )}
      </div>

      {/* People You May Want to Follow Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">People You May Want to Follow</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        <div className="space-y-3.5">
          
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">DC</div>
              <div>
                <h4 className="text-xs font-black text-gray-900">DesignCore Studio</h4>
                <span className="text-[10px] text-gray-500 block leading-tight">Architecture Firm</span>
              </div>
            </div>
            <button className="h-7 px-2.5 rounded-md border border-brand hover:bg-brand/5 text-brand text-[10px] font-bold transition-all cursor-pointer bg-white">
              + Follow
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded bg-brand/10 text-brand font-bold text-xs flex items-center justify-center">XI</div>
              <div>
                <h4 className="text-xs font-black text-gray-900">XYZ Infra Projects</h4>
                <span className="text-[10px] text-gray-500 block leading-tight">Construction Company</span>
              </div>
            </div>
            <button className="h-7 px-2.5 rounded-md border border-brand hover:bg-brand/5 text-brand text-[10px] font-bold transition-all cursor-pointer bg-white">
              + Follow
            </button>
          </div>

        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<RightSidebar />}>
      <div className="space-y-6">
        
        {/* Network Filtering Sub-Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex items-center gap-6">
            {subTabs.map((tab) => {
              const active = activeSubTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveSubTab(tab.id)}
                  className={`pb-3.5 text-sm font-bold relative transition-all duration-200 cursor-pointer ${
                    active ? 'text-brand' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>{tab.label}</span>
                    {'count' in tab && (
                      <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-brand text-white' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {tab.count}
                      </span>
                    )}
                  </span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.75 bg-brand rounded-t-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeSubTab === 'all' || activeSubTab === 'pending' ? (
          <>
            {/* Search & Filters Row */}
            <div className="flex flex-col md:flex-row gap-3 bg-white border border-gray-200 rounded-2xl p-4 shadow-3xs">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name, skills, company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full h-10 rounded-xl border bg-gray-50 pl-10 pr-4 text-xs text-gray-900 transition-all outline-none ${
                    searchFocused ? 'border-brand bg-white ring-2 ring-brand/10 shadow-xs' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>
              <div className="flex items-center gap-3">
                <select className="h-10 rounded-xl border border-gray-200 bg-white text-xs px-3 font-semibold text-gray-700 outline-none hover:border-gray-300 cursor-pointer">
                  <option>All Locations</option>
                  <option>Gurgaon, HR</option>
                  <option>Noida, UP</option>
                  <option>Mumbai, MH</option>
                  <option>Bangalore, KA</option>
                </select>
                <button className="h-10 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1.5 hover:border-gray-300 transition-all cursor-pointer">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-gray-500" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            {/* People You May Know Section */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-sm font-black text-gray-900">People you may know</h2>
                <button className="text-xs font-bold text-brand hover:underline cursor-pointer">View All</button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-3.5">
                
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, idx) => (
                    <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs animate-pulse h-48 space-y-2">
                      <div className="h-12 w-12 rounded-full bg-gray-150" />
                      <div className="h-3.5 bg-gray-150 rounded w-2/3" />
                      <div className="h-2.5 bg-gray-100 rounded w-1/2" />
                      <div className="h-8 bg-gray-150 rounded w-full mt-3" />
                    </div>
                  ))
                ) : filteredSuggestions.length > 0 ? (
                  filteredSuggestions.map((sug) => (
                    <div 
                      key={sug.id} 
                      className="bg-white border border-gray-200 hover:border-brand/30 rounded-xl p-4 text-center flex flex-col justify-between items-center shadow-2xs hover:shadow-sm transition-all group"
                    >
                      <div className="flex flex-col items-center">
                        <div className="h-12 w-12 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-sm mb-2.5 relative">
                          {sug.avatarText}
                          <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-white" />
                        </div>
                        <h3 className="text-xs font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-snug">{sug.name}</h3>
                        <span className="text-[10px] text-gray-500 font-medium block mt-0.5 line-clamp-1 leading-none">{sug.role}</span>
                        <span className="text-[9px] text-gray-400 block mt-0.5 leading-none">{sug.company}</span>
                        
                        <span className="text-[9px] text-gray-405 block mt-3 font-semibold">{sug.mutualConnections} mutual connections</span>
                      </div>
                      <button className="w-full mt-4 h-8 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-[11px] font-bold transition-all cursor-pointer bg-white">
                        + Connect
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="col-span-full text-center py-6 text-xs text-gray-400 font-bold bg-white rounded-xl border">
                    No recommendations match your query.
                  </div>
                )}

              </div>
            </div>

            {/* Recent Updates from Your Network */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-black text-gray-900">Recent Updates from Your Network</h2>
                <button className="text-xs font-bold text-brand hover:underline cursor-pointer">View All</button>
              </div>

              {/* Skyline Projects Showcase Post */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-3xs space-y-4 group">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded bg-[#0d0f12] text-white flex items-center justify-center font-bold text-xs">SK</div>
                    <div>
                      <h4 className="text-sm font-black text-gray-900 group-hover:text-brand transition-colors">Skyline Projects</h4>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold mt-0.5">
                        <span>2h ago</span>
                        <span>•</span>
                        <div className="flex items-center gap-0.5">
                          <MapPin className="h-3 w-3" />
                          <span>Gurgaon, Haryana</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button className="text-gray-450 hover:text-gray-655 text-sm font-bold pb-2 cursor-pointer bg-transparent border-0">•••</button>
                </div>

                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                  We have completed another successful commercial project in Gurgaon. Looking forward to more collaborations!
                </p>

                {/* Skyline Showcase Photos */}
                <div className="grid grid-cols-3 gap-2 rounded-xl overflow-hidden bg-gray-50 border border-gray-100 p-1">
                  <div className="h-40 bg-gray-200 flex items-center justify-center relative overflow-hidden group/img">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand/5 to-brand/20 opacity-40 group-hover/img:opacity-0 transition-opacity" />
                    <div className="w-full h-full flex flex-col items-center justify-center border border-dashed border-gray-300 p-2">
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-center">Structure A</span>
                    </div>
                  </div>
                  <div className="h-40 bg-gray-200 flex items-center justify-center relative overflow-hidden group/img">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/5 to-blue-200/20 opacity-40 group-hover/img:opacity-0 transition-opacity" />
                    <div className="w-full h-full flex flex-col items-center justify-center border border-dashed border-gray-300 p-2">
                      <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest text-center">Interior A</span>
                    </div>
                  </div>
                  <div className="h-40 bg-gray-200 flex items-center justify-center relative overflow-hidden group/img">
                    <div className="absolute inset-0 bg-black/60 z-10 flex flex-col items-center justify-center text-white" />
                    <div className="w-full h-full flex flex-col items-center justify-center border border-dashed border-gray-300 p-2 text-white">
                      <span className="text-lg font-black relative z-20">+3</span>
                    </div>
                  </div>
                </div>

                {/* Stats & Actions */}
                <div className="flex items-center justify-between text-[11px] text-gray-500 pt-1 border-b border-gray-100 pb-2.5 font-semibold">
                  <div className="flex items-center gap-1 text-gray-700">
                    <div className="h-4.5 w-4.5 rounded-full bg-brand text-white flex items-center justify-center text-[9px] leading-none">👍</div>
                    <span>56</span>
                  </div>
                </div>

                {/* Interactive Action Buttons */}
                <div className="flex items-center justify-between text-xs font-bold text-gray-600 px-2 py-0.5">
                  <button className="flex items-center gap-1.5 hover:text-brand transition-colors cursor-pointer py-1 bg-transparent border-0">
                    <ThumbsUp className="h-4 w-4" />
                    <span>Like</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-brand transition-colors cursor-pointer py-1 bg-transparent border-0">
                    <MessageSquare className="h-4 w-4" />
                    <span>Comment</span>
                  </button>
                  <button className="flex items-center gap-1.5 hover:text-brand transition-colors cursor-pointer py-1 bg-transparent border-0">
                    <Share2 className="h-4 w-4" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

            </div>
          </>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-3xs">
            <Users2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-black text-gray-800">Connection Space</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1.5 leading-relaxed">
              You are currently viewing empty folders in this directory. Search active profiles under 'All People' tab!
            </p>
            <button 
              onClick={() => setActiveSubTab('all')} 
              className="mt-4 px-4 h-9 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all cursor-pointer border-0"
            >
              Browse All People
            </button>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
