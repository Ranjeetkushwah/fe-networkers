'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, EventItem } from '@/services/api';
import { 
  Search, SlidersHorizontal, Calendar, MapPin, Clock, Video, ChevronDown, CheckCircle
} from 'lucide-react';

export default function EventsPage() {
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'My' | 'Past' | 'Registrations'>('Upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [selectedLocation, setSelectedLocation] = useState<string>('All Locations');
  const [sortBy, setSortBy] = useState('Recently Added');
  const [events, setEvents] = useState<EventItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [registeredStatus, setRegisteredStatus] = useState<Record<string, boolean>>({
    '1': true,
    '4': true,
    '2': false,
  });

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getEvents();
        setEvents(data);
      } catch (err) {
        console.error('Failed to load events:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleRegisterToggle = (eventId: string) => {
    setRegisteredStatus(prev => ({
      ...prev,
      [eventId]: !prev[eventId]
    }));
  };

  // Filter events dynamically
  const filteredEvents = events.filter(event => {
    // 1. Tab Filters
    if (activeTab === 'Registrations' || activeTab === 'My') {
      if (!registeredStatus[event.id]) return false;
    }
    if (activeTab === 'Past') {
      return event.date.day < 20;
    }

    // 2. Search query filter
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.location.toLowerCase().includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    // 3. Category selection dropdown filter
    if (selectedCategory !== 'All Categories') {
      if (event.category !== selectedCategory) return false;
    }

    // 4. Location selection filter
    if (selectedLocation !== 'All Locations') {
      if (selectedLocation === 'Online' && event.type !== 'Online') return false;
      if (selectedLocation === 'Offline' && event.type !== 'Offline') return false;
      if (selectedLocation !== 'Online' && selectedLocation !== 'Offline') {
        const matchesLoc = event.location.toLowerCase().includes(selectedLocation.toLowerCase());
        if (!matchesLoc) return false;
      }
    }

    return true;
  });

  // Right sidebar widget for Events
  const EventsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Create Event Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-center justify-between gap-4">
        <div className="flex gap-3.5 items-start">
          <div className="h-10 w-10 rounded-xl bg-brand/5 border border-brand/10 text-brand flex items-center justify-center flex-shrink-0">
            <Calendar className="h-5 w-5" />
          </div>
          <div>
            <h4 className="text-sm font-black text-gray-900 leading-tight">Create Event</h4>
            <p className="text-[11px] text-gray-400 mt-1 leading-normal font-semibold">Host events and connect with professionals.</p>
          </div>
        </div>
        <button className="h-9 px-4 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer flex-shrink-0">
          + Create New Event
        </button>
      </div>

      {/* Event Categories breakdown */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Event Categories</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>
        
        <div className="space-y-3.5">
          {[
            { name: 'Networking Meet', count: 24, color: 'text-rose-500' },
            { name: 'Webinar', count: 18, color: 'text-blue-500' },
            { name: 'Workshop', count: 12, color: 'text-amber-500' },
            { name: 'Conference', count: 9, color: 'text-purple-500' },
            { name: 'Training', count: 7, color: 'text-green-500' },
            { name: 'Other', count: 5, color: 'text-gray-500' }
          ].map((cat) => (
            <button 
              key={cat.name} 
              onClick={() => setSelectedCategory(selectedCategory === cat.name ? 'All Categories' : cat.name)}
              className={`w-full flex items-center justify-between text-left text-xs font-bold transition-all py-0.5 px-1 rounded-md ${
                selectedCategory === cat.name ? 'bg-brand/5 text-brand pl-2' : 'text-gray-600 hover:text-brand'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10.5px] text-gray-400 font-bold bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100">
                {cat.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Popular This Month Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Popular This Month</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {[
            { title: 'Real Estate Networking Meet', date: '10 May 2025', count: 132, colorClass: 'bg-red-500' },
            { title: 'AI in Construction Webinar', date: '15 May 2025', count: 98, colorClass: 'bg-blue-500' },
            { title: 'Builders & Contractors Meet', date: '20 May 2025', count: 120, colorClass: 'bg-rose-500' }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3.5 items-start">
              <div className={`h-11 w-11 rounded-lg ${item.colorClass} flex-shrink-0 relative overflow-hidden flex items-center justify-center text-white font-extrabold text-[11px]`}>
                EV
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-black text-gray-900 leading-snug truncate hover:text-brand cursor-pointer">
                  {item.title}
                </h4>
                <span className="text-[9.5px] text-gray-450 font-bold block mt-0.5">{item.date}</span>
                <span className="text-[9.5px] text-brand font-black block mt-0.5">{item.count} Registrations</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<EventsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title Block */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Events</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Discover, connect and grow at exclusive business events.
          </p>
        </div>

        {/* Sub-tabs Panel */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'Upcoming', label: 'Upcoming Events' },
            { key: 'My', label: 'My Events' },
            { key: 'Past', label: 'Past Events' },
            { key: 'Registrations', label: 'My Registrations' }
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

        {/* Filter Selection Row */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xs flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-2 flex-1 items-center min-w-0">
            {/* Search Input */}
            <div className="relative flex-1 min-w-[200px] max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input 
                type="text"
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 rounded-lg border border-gray-200 bg-gray-50 pl-10 pr-4 text-xs outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all font-medium text-gray-900"
              />
            </div>

            {/* Category Select Dropdown */}
            <div className="relative">
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>All Categories</option>
                <option>Networking Meet</option>
                <option>Webinar</option>
                <option>Workshop</option>
                <option>Conference</option>
                <option>Training</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            </div>

            {/* Location Select Dropdown */}
            <div className="relative">
              <select 
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="h-9 rounded-lg border border-gray-200 bg-gray-50 pl-3 pr-8 text-xs font-bold text-gray-700 outline-none hover:border-gray-300 focus:border-brand transition-all appearance-none cursor-pointer"
              >
                <option>All Locations</option>
                <option>Online</option>
                <option>Offline</option>
                <option>Gurugram</option>
                <option>Noida</option>
                <option>Pune</option>
                <option>Bangalore</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400 pointer-events-none" />
            </div>

            {/* Date Select picker */}
            <button className="h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700 transition-colors cursor-pointer bg-white">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span>Select Date</span>
            </button>
          </div>

          <button className="h-9 px-3 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 flex items-center gap-2 text-xs font-bold text-gray-700 transition-colors cursor-pointer bg-white">
            <SlidersHorizontal className="h-4 w-4 text-gray-400" />
            <span>Filters</span>
          </button>
        </div>

        {/* Event Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-2xl h-72 animate-pulse overflow-hidden">
                <div className="h-40 bg-gray-200 w-full" />
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                  <div className="h-8 bg-gray-200 rounded w-full" />
                </div>
              </div>
            ))
          ) : filteredEvents.length > 0 ? (
            filteredEvents.map((event) => {
              const isOnline = event.type === 'Online';
              const isRegistered = registeredStatus[event.id];
              const imageBgTheme = isOnline ? 'from-blue-600 to-indigo-900' : 'from-brand/80 to-red-955';
              const locationIconColor = isOnline ? 'text-blue-500' : 'text-brand';
              const actionBtnBorder = isOnline ? 'border-blue-600 text-blue-600 hover:bg-blue-55' : 'border-brand text-brand hover:bg-brand/5';

              return (
                <div 
                  key={event.id}
                  className="bg-white border border-gray-200 hover:border-brand/35 rounded-2xl shadow-sm transition-all hover:shadow-md flex flex-col justify-between overflow-hidden group"
                >
                  {/* Top Image part */}
                  <div className={`h-40 bg-gradient-to-br ${imageBgTheme} relative p-4 flex flex-col justify-between flex-shrink-0 overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/10 opacity-30 pointer-events-none" />

                    {/* Date overlay badge */}
                    <div className="absolute top-3.5 left-3.5 text-center w-12 border border-red-200/20 rounded-lg overflow-hidden bg-white shadow-md z-10">
                      <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-0.5 tracking-wider leading-none">
                        {event.date.month}
                      </div>
                      <div className="text-gray-900 font-black text-base py-1 leading-none">
                        {event.date.day}
                      </div>
                      <div className="bg-gray-50 text-gray-400 text-[8px] font-bold py-0.5 leading-none border-t border-gray-100">
                        {event.date.weekday}
                      </div>
                    </div>

                    {/* Category Label at bottom-left */}
                    <div className="mt-auto flex items-center justify-between relative z-10">
                      <span className={`px-2 py-0.75 rounded-md font-bold text-[9px] text-white flex items-center gap-1 shadow-sm uppercase tracking-wider ${
                        isOnline ? 'bg-blue-650/90' : 'bg-gray-900/90'
                      }`}>
                        {isOnline && <Video className="h-3 w-3" />}
                        <span>{event.type} Event</span>
                      </span>
                    </div>
                  </div>

                  {/* Body Content area */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-black text-gray-900 line-clamp-1 group-hover:text-brand transition-colors leading-tight">
                        {event.title}
                      </h3>

                      {/* Location and time items */}
                      <div className="space-y-1.5 mt-2.5 text-[11px] text-gray-500 font-semibold">
                        <div className="flex items-center gap-1.5 truncate">
                          <MapPin className={`h-3.5 w-3.5 ${locationIconColor}`} />
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-gray-400" />
                          <span>{event.time}</span>
                        </div>
                      </div>

                      <p className="text-[11px] text-gray-405 font-medium leading-relaxed mt-3 line-clamp-2">
                        {event.description}
                      </p>
                    </div>

                    {/* Footer - Attendees list & CTA */}
                    <div className="mt-4 pt-4 border-t border-gray-50">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center -space-x-1.5">
                          {event.attendeesAvatars.map((av, idx) => (
                            <div key={idx} className="h-6 w-6 rounded-full border-2 border-white bg-brand/10 text-brand flex items-center justify-center text-[9px] font-black">
                              {av}
                            </div>
                          ))}
                          <div className="h-6 w-6 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[8px] font-black text-gray-500">
                            +{event.attendeesCount}
                          </div>
                        </div>

                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                          {event.category}
                        </span>
                      </div>

                      {/* Register/Action Buttons grid */}
                      <div className="grid grid-cols-2 gap-2">
                        <button className={`h-8 rounded-lg border text-xs font-bold transition-all cursor-pointer flex items-center justify-center bg-white ${actionBtnBorder}`}>
                          View Details
                        </button>
                        
                        {isOnline ? (
                          <button 
                            onClick={() => handleRegisterToggle(event.id)}
                            className={`h-8 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                              isRegistered 
                                ? 'bg-green-50 text-green-700 border border-green-200' 
                                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
                            }`}
                          >
                            {isRegistered ? 'Joined' : 'Join Online'}
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleRegisterToggle(event.id)}
                            className={`h-8 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1 ${
                              isRegistered 
                                ? 'bg-green-50 text-green-700 border border-green-200' 
                                : 'bg-brand hover:bg-brand-hover text-white shadow-sm'
                            }`}
                          >
                            {isRegistered ? 'Registered' : 'Register Now'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center py-14 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No matching events found. Please adjust filters or query parameters.
            </div>
          )}
        </div>

        {/* View All Events Button */}
        <button className="w-full mt-4 h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
          View All Events
        </button>

      </div>
    </AppLayout>
  );
}
