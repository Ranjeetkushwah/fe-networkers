'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, CompanyItem } from '@/services/api';
import { 
  Search, ChevronDown, Grid, List, MoreVertical, Plus, 
  MapPin, Building, ShieldCheck, ChevronRight
} from 'lucide-react';

export default function CompaniesPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'My' | 'Following' | 'Recent'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('All Industries');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [sortBy, setSortBy] = useState('Recently Added');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [companies, setCompanies] = useState<CompanyItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getCompanies();
        setCompanies(data);
      } catch (err) {
        console.error('Failed to load companies:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Tab, search, location filters
  const filteredCompanies = companies.filter(company => {
    // Tab filters
    if (activeTab === 'My' && company.id !== '1' && company.id !== '4') return false;
    if (activeTab === 'Following' && company.id !== '2' && company.id !== '3') return false;

    // Search query filters
    const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          company.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          company.location.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    // Industry selector dropdown
    if (selectedIndustry !== 'All Industries') {
      if (company.industryTag !== selectedIndustry) return false;
    }

    // Location selector dropdown
    if (selectedLocation !== 'All Locations') {
      const matchesLoc = company.location.toLowerCase().includes(selectedLocation.toLowerCase());
      if (!matchesLoc) return false;
    }

    return true;
  });

  // Right sidebar widget for Companies
  const CompaniesRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Overview stats Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Company Overview</h3>
        
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[
            { label: 'Total Companies', count: 128, color: 'bg-purple-50 text-purple-650' },
            { label: 'My Companies', count: 12, color: 'bg-green-50 text-green-755' },
            { label: 'Following', count: 24, color: 'bg-blue-50 text-blue-650' },
            { label: 'Recently Viewed', count: 8, color: 'bg-amber-50 text-amber-655' }
          ].map((item, idx) => (
            <div key={idx} className="p-3 border border-gray-100 rounded-xl flex flex-col justify-between">
              <span className={`block text-sm font-black leading-none ${item.color.split(' ')[1]}`}>{item.count}</span>
              <span className="text-[9.5px] text-gray-400 block font-semibold mt-1.5 leading-none">{item.label}</span>
            </div>
          ))}
        </div>

        <button className="w-full py-2.5 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-1.5 border-0">
          <Plus className="h-4 w-4" />
          <span>Add Company</span>
        </button>
      </div>

      {/* Top Industries indicators */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Top Industries</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {[
            { name: 'Real Estate', count: 28, pct: 22 },
            { name: 'Construction', count: 24, pct: 19 },
            { name: 'Architecture', count: 18, pct: 14 },
            { name: 'Engineering', count: 16, pct: 12 },
            { name: 'Manufacturing', count: 12, pct: 9 }
          ].map((ind, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between font-bold text-gray-700 mb-1">
                <span>{ind.name}</span>
                <span className="text-gray-400">{ind.count} ({ind.pct}%)</span>
              </div>
              <div className="w-full bg-gray-100 h-1 rounded-full overflow-hidden">
                <div className="bg-brand h-full rounded-full" style={{ width: `${ind.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Locations progress lists */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Top Locations</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {[
            { name: 'Gurugram, HR', count: 28, pct: 22 },
            { name: 'Bangalore, KA', count: 20, pct: 16 },
            { name: 'Mumbai, MH', count: 18, pct: 14 },
            { name: 'Pune, MH', count: 16, pct: 12 },
            { name: 'Noida, UP', count: 12, pct: 9 }
          ].map((loc, idx) => (
            <div key={idx} className="text-xs">
              <div className="flex justify-between font-bold text-gray-700 mb-1">
                <span>{loc.name}</span>
                <span className="text-gray-400">{loc.count} ({loc.pct}%)</span>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className="bg-brand h-full rounded-full" style={{ width: `${loc.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<CompaniesRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title blocks */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Companies</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Discover and connect with companies in your network.
          </p>
        </div>

        {/* Categories navigation tabs */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: 'All Companies (128)' },
            { key: 'My', label: 'My Companies (12)' },
            { key: 'Following', label: 'Following (24)' },
            { key: 'Recent', label: 'Recently Viewed' }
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

        {/* Toolbar rows filters */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xs flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-2 flex-1 items-center min-w-0">
            {/* Search Input box */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium text-gray-900"
              />
            </div>

            {/* Industry Selector select dropdown */}
            <div className="relative">
              <select 
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>All Industries</option>
                <option>Real Estate</option>
                <option>Construction</option>
                <option>Architecture</option>
                <option>Engineering</option>
                <option>Landscaping</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            </div>

            {/* Location select filter */}
            <div className="relative">
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>All Locations</option>
                <option>Gurugram</option>
                <option>Noida</option>
                <option>Pune</option>
                <option>Mumbai</option>
                <option>Bangalore</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Sort by dropdown selection */}
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>Recently Added</option>
                <option>Popularity</option>
                <option>Size (Employees)</option>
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

        {/* Dynamic Interactive Companies Grid/List */}
        <div className={`grid gap-4.5 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4.5 flex gap-4 items-center animate-pulse">
                <div className="h-11 w-11 bg-gray-200 rounded-xl flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
                <div className="h-8 bg-gray-200 rounded w-20 flex-shrink-0" />
              </div>
            ))
          ) : filteredCompanies.length > 0 ? (
            filteredCompanies.map((company) => (
              <div 
                key={company.id}
                className="bg-white border border-gray-200 hover:border-brand/25 rounded-2xl p-4.5 shadow-sm transition-all hover:shadow-xs flex items-center justify-between gap-4 group"
              >
                
                <div className="flex gap-4 items-center min-w-0 flex-1">
                  {/* Left avatar initials */}
                  <div className="h-11 w-11 bg-brand/10 border border-brand/20 text-brand rounded-xl font-black text-base flex items-center justify-center flex-shrink-0">
                    {company.avatarText}
                  </div>

                  {/* Company detailed info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                        {company.name}
                      </h3>
                      <ShieldCheck className="h-3.5 w-3.5 text-green-600 flex-shrink-0 fill-green-50" />
                    </div>

                    <p className="text-[10.5px] text-gray-500 font-semibold block truncate leading-none mt-1">
                      {company.category}
                    </p>

                    <div className="flex items-center gap-3.5 mt-2.5 text-[10px] text-gray-400 font-bold flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span className="truncate">{company.location}</span>
                      </span>
                      <span className="flex items-center gap-1 border-l border-gray-200 pl-3">
                        <Building className="h-3.5 w-3.5 text-gray-400" />
                        <span>{company.employees} Employees</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right metadata controls and View profile */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <span className={`px-2 py-0.5 rounded-md font-bold text-[9px] border inline-block ${company.industryColor}`}>
                      {company.industryTag}
                    </span>
                    <span className="text-[10px] text-gray-500 font-bold block mt-1.5 whitespace-nowrap">{company.connections} connections</span>
                  </div>

                  <button className="h-8 px-3.5 rounded-lg border border-brand hover:bg-brand text-brand hover:text-white text-xs font-bold transition-all cursor-pointer bg-white">
                    View Profile
                  </button>
                  
                  <button className="h-8 w-8 rounded-lg hover:bg-gray-150 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors cursor-pointer bg-white">
                    <MoreVertical className="h-4.5 w-4.5" />
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No companies match this filter criteria.
            </div>
          )}
        </div>

        {/* Load More Companies button */}
        <button className="w-full mt-2 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 bg-white">
          <span>Load More Companies</span>
          <ChevronDown className="h-4 w-4" />
        </button>

      </div>
    </AppLayout>
  );
}
