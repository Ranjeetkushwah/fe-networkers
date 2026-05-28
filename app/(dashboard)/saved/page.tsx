'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, SavedItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, ChevronDown, Grid, List, MoreVertical,
  CheckCircle, Plus, Users2, FileText, Bookmark, 
  MapPin, FolderPlus
} from 'lucide-react';

export default function SavedPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Person' | 'Company' | 'Requirement' | 'Post'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Recently Saved');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getSavedItems();
        setSavedItems(data);
      } catch (err) {
        console.error('Failed to load saved items:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtering based on tab, search query
  const filteredItems = savedItems.filter(item => {
    if (activeTab !== 'All' && item.type !== activeTab) return false;
    
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.type.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Right sidebar widget for Saved Page
  const SavedRightSidebar = () => (
    <div className="space-y-6">
      
      {/* My Collections Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">My Collections</h3>
          <button className="h-7 px-3.5 rounded-lg border border-brand text-brand hover:bg-brand/5 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-white">
            <Plus className="h-3.5 w-3.5" />
            <span>New Collection</span>
          </button>
        </div>

        <div className="space-y-3.5">
          {[
            { name: 'Potential Clients', count: 12, color: 'bg-green-50 text-green-700 border border-green-100' },
            { name: 'Top Architects', count: 8, color: 'bg-blue-50 text-blue-600 border border-blue-100' },
            { name: 'Preferred Partners', count: 10, color: 'bg-amber-50 text-amber-600 border border-amber-100' },
            { name: 'Job Requirements', count: 7, color: 'bg-pink-50 text-pink-600 border border-pink-100' }
          ].map((coll, idx) => (
            <div key={idx} className="flex items-center justify-between text-xs font-bold text-gray-700">
              <div className="flex items-center gap-2.5">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${coll.color}`}>
                  <Bookmark className="h-4 w-4" />
                </div>
                <span>{coll.name}</span>
              </div>
              <span className="text-[10px] text-gray-400 font-bold bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                {coll.count} items
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-4 pt-3.5 flex justify-center text-xs font-bold text-brand hover:underline cursor-pointer">
          View All Collections
        </div>
      </div>

      {/* Recently Saved Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">Recently Saved</h3>
        
        <div className="space-y-3.5">
          {[
            { title: 'GreenSpace Landscapes', type: 'Company', time: '2 hours ago' },
            { title: 'Interior Designer for Villa Project', type: 'Requirement', time: '5 hours ago' },
            { title: 'Vivek Singh', type: 'Person', time: '1 day ago' },
            { title: 'Modern Office Design Trends', type: 'Post', time: '1 day ago' },
            { title: 'MEP Contractors', type: 'Company', time: '2 days ago' }
          ].map((item, idx) => (
            <div key={idx} className="flex justify-between items-start gap-2.5 text-xs">
              <div className="min-w-0">
                <h4 className="font-black text-gray-900 truncate leading-snug hover:text-brand cursor-pointer">{item.title}</h4>
                <span className="text-[9.5px] text-gray-450 font-bold block mt-0.5">{item.type} • {item.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Organize Banner */}
      <div className="bg-gradient-to-br from-gray-55 to-white border border-gray-200 rounded-2xl p-5 shadow-sm text-center space-y-4">
        <div className="h-10 w-10 rounded-full bg-brand/5 border border-brand/10 text-brand flex items-center justify-center mx-auto">
          <FolderPlus className="h-5 w-5" />
        </div>
        <div>
          <h4 className="text-xs font-black text-gray-900">Save Better. Stay Organized.</h4>
          <p className="text-[10.5px] text-gray-400 mt-1 leading-normal font-semibold">Use collections to categorize your saved items and find them easily anytime.</p>
        </div>
        <button className="w-full py-2 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
          Create Collection
        </button>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<SavedRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title row */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Saved</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            All your saved people, companies, requirements and posts in one place.
          </p>
        </div>

        {/* Tab filters navigation bar */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: 'All Saved (48)' },
            { key: 'Person', label: 'People (18)' },
            { key: 'Company', label: 'Companies (14)' },
            { key: 'Requirement', label: 'Requirements (8)' },
            { key: 'Post', label: 'Posts (8)' }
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
                placeholder="Search saved items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium text-gray-950"
              />
            </div>

            <button className="h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700 transition-colors cursor-pointer bg-white">
              <SlidersHorizontal className="h-4 w-4 text-gray-400" />
              <span>Filters</span>
            </button>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Sort by selector */}
            <div className="relative">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>Recently Saved</option>
                <option>Alphabetical</option>
                <option>Oldest Saved</option>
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

        {/* Dynamic Saved list wrapper */}
        <div className={`grid gap-4 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl p-4 flex gap-4 animate-pulse items-center">
                <div className="h-10 w-10 bg-gray-200 rounded-full flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                  <div className="h-3 w-1/2 bg-gray-200 rounded" />
                </div>
                <div className="h-6 w-16 bg-gray-200 rounded flex-shrink-0" />
              </div>
            ))
          ) : filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const badgeColors = {
                Person: 'bg-green-50 text-green-700 border-green-150',
                Company: 'bg-purple-50 text-purple-700 border-purple-150',
                Requirement: 'bg-amber-50 text-amber-700 border-amber-150',
                Post: 'bg-blue-50 text-blue-700 border-blue-150'
              }[item.type];

              return (
                <div 
                  key={item.id}
                  className="bg-white border border-gray-200 hover:border-brand/25 rounded-2xl p-4 shadow-sm transition-all hover:shadow-xs flex items-center justify-between gap-4 group"
                >
                  
                  <div className="flex gap-4 items-center min-w-0 flex-1">
                    {/* Left representational thumbnail block */}
                    <div className="flex-shrink-0">
                      {item.avatarText ? (
                        <div className="h-10 w-10 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-black text-sm relative">
                          {item.avatarText}
                          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border border-white" />
                        </div>
                      ) : item.imageThumbnail ? (
                        <div className="h-10 w-10 bg-gray-900 text-white rounded-lg flex items-center justify-center font-black text-[9px]">
                          POST
                        </div>
                      ) : item.type === 'Requirement' ? (
                        <div className="h-10 w-10 bg-amber-50 border border-amber-100 rounded-lg text-amber-600 flex items-center justify-center flex-shrink-0">
                          <FileText className="h-5 w-5" />
                        </div>
                      ) : null}
                    </div>

                    {/* Middle core descriptive details */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                          {item.title}
                        </h3>
                        {item.type !== 'Requirement' && item.type !== 'Post' && (
                          <CheckCircle className="h-3.5 w-3.5 text-green-600 flex-shrink-0 fill-green-50" />
                        )}
                      </div>

                      <p className="text-[10.5px] text-gray-500 font-semibold block truncate leading-none mt-1">
                        {item.subtitle}
                      </p>

                      {/* Overlap information rows */}
                      <div className="flex items-center gap-3.5 mt-2 text-[10px] text-gray-400 font-bold flex-wrap">
                        {item.meta1 && (
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{item.meta1}</span>
                          </span>
                        )}
                        {item.meta2 && (
                          <span className="flex items-center gap-1 border-l border-gray-200 pl-3">
                            <Users2 className="h-3 w-3 flex-shrink-0" />
                            <span className="truncate">{item.meta2}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Saved on and type tag indicators */}
                  <div className="flex items-center gap-4 flex-shrink-0">
                    <div className="text-right">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[9px] border inline-block ${badgeColors}`}>
                        {item.type}
                      </span>
                      <span className="text-[9.5px] text-gray-400 font-bold block mt-1.5 whitespace-nowrap">Saved on {item.dateSaved}</span>
                    </div>

                    <button className="h-8 w-8 rounded-lg hover:bg-gray-150 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors cursor-pointer bg-white">
                      <MoreVertical className="h-4.5 w-4.5" />
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No saved items match this category filter.
            </div>
          )}
        </div>

        {/* Load more saved list row button */}
        <button className="w-full mt-2 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
          Load More
        </button>

      </div>
    </AppLayout>
  );
}
