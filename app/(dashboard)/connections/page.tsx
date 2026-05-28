'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, ConnectionItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, ChevronDown, Grid, List, MoreVertical, MessageSquare,
  Users2, UserCheck, Plus, CheckSquare, Square, ChevronRight, X, UserPlus, Ban
} from 'lucide-react';

export default function ConnectionsPage() {
  const [activeTab, setActiveTab] = useState<'All' | '1st' | '2nd' | 'Sent' | 'Received'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recently Connected');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [connections, setConnections] = useState<ConnectionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic suggested list matching People You May Know
  const [suggestions, setSuggestions] = useState([
    { id: 's1', name: 'Amit Patel', title: 'Civil Engineer at InfraBuild', mutual: 12, avatar: 'AP' },
    { id: 's2', name: 'Karan Malhotra', title: 'Real Estate Consultant', mutual: 8, avatar: 'KM' },
    { id: 's3', name: 'Sneha Iyer', title: 'Project Coordinator', mutual: 6, avatar: 'SI' },
    { id: 's4', name: 'DesignCore Studio', title: 'Architecture Firm', mutual: 15, avatar: 'DS' }
  ]);

  // Fetch connections on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getConnections();
        setConnections(data);
      } catch (err) {
        console.error('Failed to load connections:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtering based on tab, search query
  const filteredConnections = connections.filter(conn => {
    if (activeTab === '1st' && conn.degree !== '1st') return false;
    if (activeTab === '2nd' && conn.degree !== '2nd') return false;
    
    // Sent / Received Requests lists mock representations
    if (activeTab === 'Sent') return false; 
    if (activeTab === 'Received') return false;

    const matchesSearch = conn.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          conn.role.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Sorting
  const sortedConnections = [...filteredConnections].sort((a, b) => {
    if (sortBy === 'Name (A-Z)') {
      return a.name.localeCompare(b.name);
    }
    if (sortBy === 'Mutual Connections') {
      return b.mutualConnections - a.mutualConnections;
    }
    // Default: 'Recently Connected'
    return Number(a.id) - Number(b.id);
  });

  const handleConnectSuggestion = (id: string) => {
    setSuggestions(prev => prev.filter(s => s.id !== id));
  };

  // Right sidebar widget for Connections
  const ConnectionsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Connections Stats Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Connection Stats</h3>
        
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Total Connections', count: isLoading ? '...' : connections.length, color: 'bg-red-50 text-brand border border-red-100' },
            { label: '1st Degree', count: isLoading ? '...' : connections.filter(c => c.degree === '1st').length, color: 'bg-green-50 text-green-700 border border-green-100' },
            { label: '2nd Degree', count: isLoading ? '...' : connections.filter(c => c.degree === '2nd').length, color: 'bg-blue-50 text-blue-600 border border-blue-100' },
            { label: 'Companies', count: isLoading ? '...' : connections.filter(c => c.isCompany).length, color: 'bg-purple-50 text-purple-655 border border-purple-100' }
          ].map((item, idx) => (
            <div key={idx} className="p-3 border border-gray-100 rounded-xl flex flex-col justify-between">
              <span className="block text-sm font-black text-gray-955 leading-none">{item.count}</span>
              <span className="text-[9.5px] text-gray-450 block font-semibold mt-1.5 leading-none">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Manage Network Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3.5">Manage Network</h3>
        
        <div className="space-y-3.5 text-xs font-bold text-gray-700">
          {[
            { label: 'Import Contacts', desc: 'Find and connect with your contacts', icon: Users2 },
            { label: 'Invite Connections', desc: 'Invite people to join Networkers', icon: UserPlus },
            { label: 'Blocked Users', desc: 'Manage your blocked users', icon: Ban }
          ].map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between text-left py-0.5 hover:text-brand transition-colors cursor-pointer text-gray-700 bg-transparent border-0 p-0">
              <div className="flex gap-2.5 items-center">
                <item.icon className="h-4.5 w-4.5 text-gray-450" />
                <div>
                  <span className="block leading-none">{item.label}</span>
                  <span className="text-[9.5px] text-gray-400 font-semibold block mt-1 leading-none">{item.desc}</span>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 text-gray-400" />
            </button>
          ))}
        </div>
      </div>

      {/* People You May Know Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">People You May Know</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {suggestions.length > 0 ? (
            suggestions.map((sug) => (
              <div key={sug.id} className="flex gap-3 text-xs justify-between items-center">
                <div className="flex gap-2.5 items-center min-w-0">
                  <div className="h-8.5 w-8.5 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                    {sug.avatar}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-black text-gray-800 leading-snug truncate">{sug.name}</h4>
                    <span className="text-[9.5px] text-gray-450 font-bold block truncate leading-none mt-0.5">{sug.title}</span>
                    <span className="text-[8.5px] text-gray-400 font-semibold block leading-none mt-1">{sug.mutual} mutual connections</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button 
                    onClick={() => handleConnectSuggestion(sug.id)}
                    className="h-6.5 px-2.5 rounded-md bg-white border border-brand text-brand hover:bg-brand hover:text-white font-bold text-[10px] transition-all cursor-pointer"
                  >
                    Connect
                  </button>
                  <button 
                    onClick={() => handleConnectSuggestion(sug.id)}
                    className="h-6.5 w-6.5 rounded-md hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-700 cursor-pointer border border-gray-100"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-4 text-xs font-bold text-gray-400">
              No new suggestions right now.
            </div>
          )}
        </div>

        <button className="w-full mt-4 h-9 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
          View All Suggestions
        </button>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<ConnectionsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title row */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">My Connections</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Build and manage your professional network.
          </p>
        </div>

        {/* Tab filters navigation bar */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: `All Connections (${isLoading ? '...' : connections.length})` },
            { key: '1st', label: `1st Degree (${isLoading ? '...' : connections.filter(c => c.degree === '1st').length})` },
            { key: '2nd', label: `2nd Degree (${isLoading ? '...' : connections.filter(c => c.degree === '2nd').length})` },
            { key: 'Sent', label: 'Sent Requests (12)' },
            { key: 'Received', label: 'Received Requests (16)' }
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

        {/* Filters control toolbar row */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xs flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-2 flex-1 items-center min-w-0">
            {/* Search Input box */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search connections..."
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
                <option>Recently Connected</option>
                <option>Mutual Connections</option>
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

        {/* Dynamic Connections Grid/List Feed */}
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
          ) : sortedConnections.length > 0 ? (
            sortedConnections.map((conn) => (
              <div 
                key={conn.id}
                className="bg-white border border-gray-200 hover:border-brand/25 rounded-2xl p-4.5 shadow-sm transition-all hover:shadow-xs flex items-center justify-between gap-4 group"
              >
                
                <div className="flex gap-4 items-center min-w-0 flex-1">
                  {/* Avatar text initials */}
                  <div className="h-11 w-11 bg-brand/10 border border-brand/20 text-brand rounded-xl font-black text-base flex items-center justify-center flex-shrink-0 relative">
                    {conn.avatarText}
                    <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border border-white" />
                  </div>

                  {/* Connections descriptive details */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <h3 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                        {conn.name}
                      </h3>
                      {conn.isVerified && (
                        <UserCheck className="h-3.5 w-3.5 text-green-600 flex-shrink-0 fill-green-50" />
                      )}
                    </div>

                    <p className="text-[10.5px] text-gray-500 font-semibold block truncate leading-none mt-1">
                      {conn.role}
                    </p>

                    <div className="flex items-center gap-1.5 mt-2">
                      {/* Facepile avatars stacks */}
                      <div className="flex items-center -space-x-1.5 flex-shrink-0">
                        <div className="h-5 w-5 rounded-full border border-white bg-blue-100 text-[7px] font-black text-blue-700 flex items-center justify-center">NV</div>
                        <div className="h-5 w-5 rounded-full border border-white bg-green-100 text-[7px] font-black text-green-700 flex items-center justify-center">RM</div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap">
                        {conn.mutualConnections} mutual connections
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right message controls */}
                <div className="flex items-center gap-4 flex-shrink-0">
                  <div className="text-right">
                    <span className="text-[9.5px] text-gray-450 font-bold block">Connected</span>
                    <span className="text-[10px] text-gray-805 font-black block mt-0.5 whitespace-nowrap">{conn.connectedDate}</span>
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
              No connections found matching selected filters.
            </div>
          )}
        </div>

        {/* Load More Connections row button */}
        <button className="w-full mt-2 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 bg-white">
          <span>Load More Connections</span>
        </button>

      </div>
    </AppLayout>
  );
}
