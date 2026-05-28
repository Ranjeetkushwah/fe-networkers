'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppLayout from '@/components/layout/AppLayout';
import { api, Requirement } from '@/services/api';
import { 
  Search, SlidersHorizontal, MapPin, Briefcase, 
  Send, Eye, Star, ChevronLeft, ChevronRight, 
  Plus, Users, FileText, CheckCircle2, 
  ArrowRight, ShieldAlert, Award, MessageSquare
} from 'lucide-react';

export default function RequirementsPage() {
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'my' | 'saved' | 'applied'>('all');
  const [searchFocused, setSearchFocused] = useState(false);
  const [referModalOpen, setReferModalOpen] = useState(false);
  const [selectedReq, setSelectedReq] = useState<string | null>(null);
  const [requirements, setRequirements] = useState<Requirement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const subTabs = [
    { id: 'all', label: 'All Requirements' },
    { id: 'my', label: 'My Requirements' },
    { id: 'saved', label: 'Saved' },
    { id: 'applied', label: 'Applied' },
  ] as const;

  // Fetch requirements on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getRequirements();
        setRequirements(data);
      } catch (err) {
        console.error('Failed to load requirements:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filter requirements
  const filteredRequirements = requirements.filter(req => {
    if (activeSubTab === 'my') {
      // Simulate showing your requirements
      return req.id === 1;
    }
    if (activeSubTab === 'saved') {
      return req.id === 3;
    }
    if (activeSubTab === 'applied') {
      return req.id === 2;
    }

    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.desc.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.company.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const handleReferClick = (title: string) => {
    setSelectedReq(title);
    setReferModalOpen(true);
  };

  const handleReferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReferModalOpen(false);
    alert(`Successfully sent referral for "${selectedReq}"!`);
  };

  // Right Sidebar for Requirements Board
  const RightSidebar = () => (
    <div className="space-y-6">
      
      {/* Post a Requirement Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-2">Post a Requirement</h3>
        <p className="text-xs text-gray-500 leading-relaxed mb-4">
          Share your requirement and get the best referrals from our trusted network.
        </p>
        <button className="w-full h-10 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md border-0">
          <Send className="h-4 w-4" />
          <span>Post Requirement</span>
        </button>
      </div>

      {/* Categories Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Categories</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        <div className="space-y-2.5">
          <div className="flex justify-between items-center text-xs pb-1 border-b border-gray-50 last:border-0 last:pb-0">
            <span className="font-semibold text-gray-700">Architecture</span>
            <span className="bg-gray-50 text-gray-500 font-bold px-2 py-0.5 rounded text-[10px]">
              {isLoading ? '...' : requirements.filter(r => r.skills.includes('Architecture') || r.skills.includes('Design')).length + 120}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs pb-1 border-b border-gray-50 last:border-0 last:pb-0">
            <span className="font-semibold text-gray-700">Construction</span>
            <span className="bg-gray-50 text-gray-500 font-bold px-2 py-0.5 rounded text-[10px]">
              {isLoading ? '...' : requirements.filter(r => r.skills.includes('Construction')).length + 90}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs pb-1 border-b border-gray-50 last:border-0 last:pb-0">
            <span className="font-semibold text-gray-700">Engineering</span>
            <span className="bg-gray-50 text-gray-500 font-bold px-2 py-0.5 rounded text-[10px]">
              {isLoading ? '...' : requirements.filter(r => r.skills.includes('Engineering')).length + 70}
            </span>
          </div>
          <div className="flex justify-between items-center text-xs pb-1 border-b border-gray-50 last:border-0 last:pb-0">
            <span className="font-semibold text-gray-700">Interior Design</span>
            <span className="bg-gray-50 text-gray-500 font-bold px-2 py-0.5 rounded text-[10px]">
              {isLoading ? '...' : requirements.filter(r => r.skills.includes('Interior')).length + 55}
            </span>
          </div>
        </div>
      </div>

      {/* Top Referrers Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider">Top Referrers</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        <div className="space-y-3.5">
          
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-xs">PS</div>
              <div>
                <h4 className="text-xs font-black text-gray-900 leading-snug">Pooja Sharma</h4>
                <span className="text-[10px] text-gray-400 block leading-tight">ABC Builders</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold justify-end">
                <Star className="h-3 w-3 fill-amber-500 animate-pulse" />
                <span>4.9</span>
              </div>
              <span className="text-[9px] text-gray-400 block leading-tight font-semibold">36 Referrals</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
            <div className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-xs">RM</div>
              <div>
                <h4 className="text-xs font-black text-gray-900 leading-snug">Rahul Mehta</h4>
                <span className="text-[10px] text-gray-400 block leading-tight">BuildWell Developers</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-0.5 text-xs text-amber-500 font-bold justify-end">
                <Star className="h-3 w-3 fill-amber-500" />
                <span>4.8</span>
              </div>
              <span className="text-[9px] text-gray-400 block leading-tight font-semibold">28 Referrals</span>
            </div>
          </div>

        </div>
      </div>

      {/* How It Works Widget */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">How It Works</h3>
        
        <div className="flex items-center justify-between relative mb-4">
          
          <div className="flex flex-col items-center flex-1">
            <div className="h-9 w-9 rounded-full bg-brand text-white flex items-center justify-center shadow-md transform hover:scale-105 transition-transform">
              <Send className="h-4 w-4" />
            </div>
            <span className="text-[9px] font-black text-gray-800 mt-2 block leading-tight text-center">1. Post</span>
          </div>

          <div className="text-brand font-black text-sm px-0.5">→</div>

          <div className="flex flex-col items-center flex-1">
            <div className="h-9 w-9 rounded-full bg-white border border-brand text-brand flex items-center justify-center shadow-xs transform hover:scale-105 transition-transform">
              <Users className="h-4 w-4" />
            </div>
            <span className="text-[9px] font-black text-gray-800 mt-2 block leading-tight text-center">2. Refer</span>
          </div>

          <div className="text-brand font-black text-sm px-0.5">→</div>

          <div className="flex flex-col items-center flex-1">
            <div className="h-9 w-9 rounded-full bg-white border border-brand text-brand flex items-center justify-center shadow-xs transform hover:scale-105 transition-transform">
              <MessageSquare className="h-4 w-4" />
            </div>
            <span className="text-[9px] font-black text-gray-800 mt-2 block leading-tight text-center">3. Connect</span>
          </div>

        </div>

        <button className="w-full h-9 rounded-lg border border-brand hover:border-brand-hover text-brand hover:text-brand-hover text-xs font-bold transition-all cursor-pointer bg-white">
          Learn More
        </button>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<RightSidebar />}>
      <div className="space-y-6">
        
        {/* Requirements Filtering Sub-Tabs */}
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
                  <span>{tab.label}</span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.75 bg-brand rounded-t-full" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {activeSubTab === 'all' || filteredRequirements.length > 0 ? (
          <>
            {/* Search & Filters Row */}
            <div className="flex flex-col md:flex-row gap-3 bg-white border border-gray-200 rounded-2xl p-4 shadow-3xs">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search requirements..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full h-10 rounded-xl border bg-gray-50 pl-10 pr-4 text-xs text-gray-900 transition-all outline-none ${
                    searchFocused ? 'border-brand bg-white ring-2 ring-brand/10 shadow-xs' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>
              <div className="flex items-center gap-3 flex-wrap">
                <select className="h-10 rounded-xl border border-gray-200 bg-white text-xs px-3 font-semibold text-gray-700 outline-none hover:border-gray-300 cursor-pointer">
                  <option>All Categories</option>
                  <option>Architecture</option>
                  <option>Construction</option>
                  <option>Engineering</option>
                  <option>Interior Design</option>
                </select>
                <button className="h-10 px-4 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 flex items-center gap-1.5 hover:border-gray-300 transition-all cursor-pointer">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-gray-500" />
                  <span>Filters</span>
                </button>
              </div>
            </div>

            {/* Requirements Board Lists */}
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-3xs animate-pulse flex flex-col md:flex-row gap-5 justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-2.5">
                        <div className="h-9 w-9 bg-gray-150 rounded-lg flex-shrink-0" />
                        <div className="space-y-1.5 flex-1">
                          <div className="h-3.5 bg-gray-150 rounded w-1/3" />
                          <div className="h-2.5 bg-gray-100 rounded w-1/4" />
                        </div>
                      </div>
                      <div className="h-3 bg-gray-150 rounded w-full" />
                      <div className="h-3 bg-gray-150 rounded w-5/6" />
                      <div className="flex gap-2">
                        <div className="h-5 bg-gray-100 rounded w-16" />
                        <div className="h-5 bg-gray-100 rounded w-16" />
                      </div>
                    </div>
                    <div className="h-10 bg-gray-150 rounded w-36 flex-shrink-0" />
                  </div>
                ))
              ) : filteredRequirements.length > 0 ? (
                filteredRequirements.map((req) => (
                  <div key={req.id} className="bg-white border border-gray-200 hover:border-brand/30 rounded-2xl p-5 shadow-3xs hover:shadow-xs transition-all flex flex-col md:flex-row gap-5 items-start md:items-stretch justify-between group">
                    <div className="flex-1 space-y-3">
                      
                      {/* Header line */}
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2.5">
                          <div className="h-9 w-9 rounded-lg bg-brand/5 border border-brand/10 flex items-center justify-center text-brand font-black text-xs">
                            {req.company.substring(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-black text-gray-900 group-hover:text-brand transition-colors leading-snug">
                                {req.title}
                              </h3>
                              <span className={`font-bold text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider ${
                                req.status === 'Urgent' ? 'bg-red-50 text-brand' : 'bg-emerald-50 text-emerald-600'
                              }`}>
                                {req.status}
                              </span>
                            </div>
                            <span className="text-[11px] text-gray-400 font-semibold block leading-none mt-1">
                              {req.company} | {req.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Desc */}
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">
                        {req.desc}
                      </p>

                      {/* Skills Tag capsules */}
                      <div className="flex items-center gap-1.5 flex-wrap pt-1">
                        {req.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="bg-brand/5 text-brand border border-brand/10 font-bold text-[9px] px-2.5 py-0.5 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>

                    </div>

                    {/* Right Side Stats & Actions */}
                    <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-5 flex-shrink-0 md:w-56 text-right">
                      
                      <div className="w-full flex md:flex-col md:items-end justify-between items-center text-right">
                        <span className="text-[9.5px] text-gray-400 font-bold uppercase tracking-wider block">Budget</span>
                        <span className="text-sm font-black text-brand leading-none mt-1 block">{req.budget}</span>
                      </div>

                      <div className="w-full flex justify-between items-center text-xs text-gray-400 font-semibold mt-4 md:mt-0 pb-3 md:pb-0">
                        <span className="text-[10px] text-gray-400 font-bold">{req.time}</span>
                        <div className="flex items-center gap-2 text-[10.5px] text-gray-500 font-bold">
                          <span>{req.referrals} Referrals</span>
                          <span>•</span>
                          <div className="flex items-center gap-0.5">
                            <Eye className="h-3.5 w-3.5" />
                            <span>{req.views} Views</span>
                          </div>
                        </div>
                      </div>

                      {/* Action buttons */}
                      <div className="w-full flex items-center gap-2 flex-shrink-0">
                        <button className="flex-1 h-9 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer bg-white">
                          View Details
                        </button>
                        <button 
                          onClick={() => handleReferClick(req.title)}
                          className="flex-1 h-9 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all shadow-sm cursor-pointer border-0"
                        >
                          Refer Now
                        </button>
                      </div>

                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs bg-white">
                  No requirements found matching your search.
                </div>
              )}
            </div>

            {/* Pagination Control */}
            <div className="flex items-center justify-center gap-1.5 pt-4">
              <button className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand hover:text-brand transition-colors cursor-pointer bg-white">
                <ChevronLeft className="h-4 w-4" />
              </button>
              
              <button className="h-8 w-8 rounded-lg bg-brand text-white flex items-center justify-center text-xs font-bold shadow-sm border-0">
                1
              </button>
              <button className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:border-brand hover:text-brand transition-colors cursor-pointer bg-white">
                2
              </button>
              <button className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:border-brand hover:text-brand transition-colors cursor-pointer bg-white">
                3
              </button>
              <span className="px-1.5 text-xs text-gray-400 font-bold">...</span>
              <button className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-600 hover:border-brand hover:text-brand transition-colors cursor-pointer bg-white">
                10
              </button>

              <button className="h-8 w-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:border-brand hover:text-brand transition-colors cursor-pointer bg-white">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-3xs">
            <Briefcase className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-black text-gray-800">Requirements Center</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1.5 leading-relaxed">
              No matching records in this sub-directory yet. Browse active client projects under 'All Requirements'!
            </p>
            <button 
              onClick={() => setActiveSubTab('all')} 
              className="mt-4 px-4 h-9 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all cursor-pointer border-0"
            >
              Browse All Requirements
            </button>
          </div>
        )}

      </div>

      {/* Refer Person Modal Overlay */}
      {referModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white border border-gray-200 rounded-2xl max-w-md w-full shadow-2xl p-6 relative overflow-hidden animate-scale-up">
            
            <button 
              onClick={() => setReferModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-sm font-black cursor-pointer bg-transparent border-0"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-brand font-black text-sm mb-2.5">
              <Award className="h-5 w-5" />
              <span>Network Referral Flow</span>
            </div>

            <h3 className="text-base font-black text-gray-900 leading-snug">
              Refer a professional for:
            </h3>
            <p className="text-xs text-gray-500 font-semibold mt-1 bg-red-50 text-brand px-3 py-1.5 rounded-lg border border-red-100">
              {selectedReq}
            </p>

            <form onSubmit={handleReferSubmit} className="mt-4 space-y-4">
              
              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 tracking-wider mb-1.5">
                  Select Member from Network
                </label>
                <select className="w-full h-10 px-3 rounded-lg border border-gray-200 bg-white text-xs font-semibold text-gray-700 outline-none hover:border-gray-300 cursor-pointer">
                  <option>Neha Verma (Structural Engineer)</option>
                  <option>Vivek Singh (Interior Designer)</option>
                  <option>Pooja Sharma (Architect)</option>
                  <option>Harpreet K. (MEP Consultant)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-gray-400 tracking-wider mb-1.5">
                  Why are they a good fit? (Referral Note)
                </label>
                <textarea 
                  required
                  rows={3}
                  placeholder="E.g., Neha has successfully engineered 3 similar commercial complexes in Gurgaon with stellar reviews..."
                  className="w-full p-3 rounded-lg border border-gray-200 text-xs text-gray-900 outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 resize-none"
                />
              </div>

              <div className="flex items-center gap-2 bg-amber-50 text-amber-700 p-2.5 rounded-lg border border-amber-100 text-[10px] leading-relaxed font-semibold">
                <ShieldAlert className="h-4.5 w-4.5 text-amber-600 flex-shrink-0" />
                <span>You will earn referer points and visibility boosts upon successful connection completion!</span>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setReferModalOpen(false)}
                  className="flex-1 h-10 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-xs font-bold transition-all cursor-pointer bg-white"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 h-10 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all shadow-md cursor-pointer border-0"
                >
                  Submit Referral
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </AppLayout>
  );
}
