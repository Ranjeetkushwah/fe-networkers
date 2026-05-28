'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, Meeting } from '@/services/api';
import { 
  Calendar, Clock, MapPin, ChevronLeft, ChevronRight, 
  Check, MoreVertical, ChevronRightIcon
} from 'lucide-react';

export default function MeetingsPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled'>('All');
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch data dynamically on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getMeetings();
        setMeetings(data);
      } catch (err) {
        console.error('Failed to load meetings:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Filtering meetings based on active tab
  const filteredMeetings = meetings.filter(meeting => {
    if (activeTab === 'All') return true;
    return meeting.status === activeTab;
  });

  // Past meetings matching the visual bottom section
  const pastMeetings = [
    { name: 'Vivek Singh', title: 'Interior Designer', date: 'May 10, 2025', avatar: 'VS' },
    { name: 'Shree Krishna Infra', title: 'Contractor', date: 'Apr 20, 2025', avatar: 'SK' },
    { name: 'DesignCore Studio', title: 'Architecture Firm', date: 'Apr 30, 2025', avatar: 'DS' },
    { name: 'ProMax Engineers', title: 'MEP Contractor', date: 'Apr 10, 2025', avatar: 'PM' }
  ];

  // Calendar render matching May 2025 visually
  const calendarDays = [
    { day: 27, isCurrentMonth: false },
    { day: 28, isCurrentMonth: false },
    { day: 29, isCurrentMonth: false },
    { day: 30, isCurrentMonth: false },
    { day: 1, isCurrentMonth: true },
    { day: 2, isCurrentMonth: true },
    { day: 3, isCurrentMonth: true },
    { day: 4, isCurrentMonth: true },
    { day: 5, isCurrentMonth: true },
    { day: 6, isCurrentMonth: true },
    { day: 7, isCurrentMonth: true },
    { day: 8, isCurrentMonth: true },
    { day: 9, isCurrentMonth: true },
    { day: 10, isCurrentMonth: true, isMeetingDay: true },
    { day: 11, isCurrentMonth: true },
    { day: 12, isCurrentMonth: true },
    { day: 13, isCurrentMonth: true },
    { day: 14, isCurrentMonth: true },
    { day: 15, isCurrentMonth: true },
    { day: 16, isCurrentMonth: true },
    { day: 17, isCurrentMonth: true },
    { day: 18, isCurrentMonth: true },
    { day: 19, isCurrentMonth: true },
    { day: 20, isCurrentMonth: true, isMeetingDay: true },
    { day: 21, isCurrentMonth: true },
    { day: 22, isCurrentMonth: true },
    { day: 23, isCurrentMonth: true },
    { day: 24, isCurrentMonth: true },
    { day: 25, isCurrentMonth: true },
    { day: 26, isCurrentMonth: true },
    { day: 27, isCurrentMonth: true },
    { day: 28, isCurrentMonth: true },
    { day: 29, isCurrentMonth: true },
    { day: 30, isCurrentMonth: true, isMeetingDay: true },
    { day: 31, isCurrentMonth: true }
  ];

  // Top info cards summary data
  const summaryDates = [
    { date: 'May 10, 2025', weekday: 'Saturday', meetingsCount: 12, participants: 24, bookedPercentage: 80, dayNum: 10 },
    { date: 'May 20, 2025', weekday: 'Tuesday', meetingsCount: 15, participants: 30, bookedPercentage: 50, dayNum: 20 },
    { date: 'May 30, 2025', weekday: 'Friday', meetingsCount: 18, participants: 36, bookedPercentage: 30, dayNum: 30 }
  ];

  // Right sidebar widget component for Meetings
  const MeetingsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Calendar Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Meeting Calendar</h3>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-700 transition-colors">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs font-bold text-gray-700">May 2025</span>
            <button className="p-1.5 hover:bg-gray-50 rounded-lg text-gray-400 hover:text-gray-700 transition-colors">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Days grid header */}
        <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
            <span key={d} className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{d[0]}</span>
          ))}
        </div>

        {/* Days grid list */}
        <div className="grid grid-cols-7 gap-1 text-center">
          {calendarDays.map((cell, idx) => (
            <div 
              key={idx} 
              className={`h-7 flex items-center justify-center text-xs font-bold rounded-full transition-all relative ${
                !cell.isCurrentMonth ? 'text-gray-300' : 'text-gray-700'
              } ${
                cell.isMeetingDay 
                  ? 'bg-brand text-white shadow-sm scale-110 hover:bg-brand-hover cursor-pointer z-10' 
                  : 'hover:bg-gray-100'
              }`}
            >
              <span>{cell.day}</span>
            </div>
          ))}
        </div>

        {/* Calendar Legend */}
        <div className="flex items-center justify-center gap-4 mt-4 pt-3.5 border-t border-gray-100 text-[10px] font-bold text-gray-500">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span>Meeting Day (10-20-30)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-gray-300" />
            <span>Other Days</span>
          </div>
        </div>
      </div>

      {/* How Offline Meetings Work Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">How Offline Meetings Work</h3>
        
        <div className="space-y-4">
          {[
            { step: '1', title: 'Get Matched', desc: 'We match you with relevant professionals.' },
            { step: '2', title: 'Online Connect', desc: 'Have a quick online meeting or chat.' },
            { step: '3', title: 'Book Offline Meeting', desc: 'Meet face-to-face on 10th, 20th or 30th.' },
            { step: '4', title: 'Grow Your Business', desc: 'Build trust and grow together.' }
          ].map((item) => (
            <div key={item.step} className="flex gap-3 animate-pulse-slow">
              <div className="h-8 w-8 rounded-lg bg-brand/10 text-brand font-black text-xs flex items-center justify-center flex-shrink-0">
                {item.step}
              </div>
              <div>
                <h4 className="text-xs font-bold text-gray-950">{item.step}. {item.title}</h4>
                <p className="text-[10px] text-gray-400 mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 h-9 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer">
          Learn More
        </button>
      </div>

      {/* Meeting Guidelines Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">Meeting Guidelines</h3>
        
        <ul className="space-y-2.5 text-xs text-gray-600 font-medium">
          {[
            'Meetings are only on 10th, 20th & 30th',
            'Be on time and professional',
            'Carry your business cards',
            'Follow safety & venue rules'
          ].map((rule, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <button className="w-full mt-4 h-9 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer">
          View All Guidelines
        </button>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<MeetingsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Header & Subtitle */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">
            Offline Meetings (10-20-30)
          </h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Face-to-face meetings happen on 10th, 20th & 30th of every month.
          </p>
        </div>

        {/* Top Info Cards Summary Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summaryDates.map((item) => (
            <div 
              key={item.dayNum} 
              className="bg-white border border-gray-200 hover:border-brand/35 rounded-2xl p-5 shadow-sm transition-all hover:shadow-md flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="flex gap-4 items-start">
                <div className="flex-shrink-0 text-center w-12 border border-red-200 rounded-lg overflow-hidden">
                  <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-1 tracking-wider leading-none">
                    May
                  </div>
                  <div className="text-gray-900 font-black text-lg py-1.5 bg-gray-50 leading-none">
                    {item.dayNum}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                    May {item.dayNum}, 2025
                  </span>
                  <h3 className="text-xs font-black text-gray-900 mt-0.5 capitalize group-hover:text-brand transition-colors">
                    {item.weekday}
                  </h3>
                  
                  <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-gray-600">
                    <div>
                      <span className="block text-gray-950 font-bold leading-tight">{item.meetingsCount}</span>
                      <span className="text-[9px] text-gray-400">Meetings</span>
                    </div>
                    <div className="border-l border-gray-200 pl-4">
                      <span className="block text-gray-950 font-bold leading-tight">{item.participants}</span>
                      <span className="text-[9px] text-gray-400">Participants</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress and Button Section */}
              <div className="mt-4 pt-4 border-t border-gray-50">
                <div className="flex justify-between items-center text-[10px] font-bold text-gray-500 mb-1.5">
                  <span>Capacity Booked</span>
                  <span className="text-gray-900">{item.bookedPercentage}% Booked</span>
                </div>
                <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden mb-4">
                  <div 
                    className="bg-brand h-full rounded-full transition-all duration-500" 
                    style={{ width: `${item.bookedPercentage}%` }} 
                  />
                </div>

                <button className="w-full py-2 rounded-lg border border-brand hover:bg-brand hover:text-white text-brand text-xs font-bold transition-all shadow-xs active:scale-98 cursor-pointer text-center block bg-white">
                  View Schedule
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Your Upcoming Meetings Center */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-base font-black text-gray-900">Your Upcoming Meetings</h2>
            <button className="text-xs font-bold text-brand hover:underline cursor-pointer">View All</button>
          </div>

          {/* Sub-tabs Filter Selection */}
          <div className="border-b border-gray-100 mb-5 flex gap-4">
            {(['All', 'Confirmed', 'Pending', 'Completed', 'Cancelled'] as const).map((tab) => {
              const active = activeTab === tab;
              return (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 text-xs font-bold relative transition-all cursor-pointer ${
                    active ? 'text-brand' : 'text-gray-400 hover:text-gray-900'
                  }`}
                >
                  <span>{tab === 'All' ? 'All Meetings' : tab}</span>
                  {active && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t" />}
                </button>
              );
            })}
          </div>

          {/* Dynamic Interactive Meeting Cards List */}
          <div className="space-y-4">
            {isLoading ? (
              // Loading Skeleton
              Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="border border-gray-100 rounded-xl p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-pulse">
                  <div className="flex gap-4 items-center flex-1">
                    <div className="h-12 w-12 bg-gray-200 rounded-lg flex-shrink-0" />
                    <div className="h-10 w-10 bg-gray-200 rounded-full flex-shrink-0" />
                    <div className="space-y-2 flex-1">
                      <div className="h-3 w-1/3 bg-gray-200 rounded" />
                      <div className="h-3 w-1/2 bg-gray-200 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2 w-32">
                    <div className="h-3 bg-gray-200 rounded w-full" />
                    <div className="h-7 bg-gray-200 rounded w-full" />
                  </div>
                </div>
              ))
            ) : filteredMeetings.length > 0 ? (
              filteredMeetings.map((meeting) => (
                <div 
                  key={meeting.id}
                  className="border border-gray-100 rounded-xl p-4.5 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-brand/20 transition-all hover:bg-gray-50/20 group"
                >
                  
                  {/* Left info area */}
                  <div className="flex gap-4 items-start md:items-center min-w-0 flex-1">
                    
                    {/* Vertical Date Badge */}
                    <div className="flex-shrink-0 text-center w-12 border border-red-200 rounded-lg overflow-hidden bg-white">
                      <div className="bg-brand text-white text-[9px] font-extrabold uppercase py-0.5 tracking-wider leading-none">
                        {meeting.date.month}
                      </div>
                      <div className="text-gray-900 font-black text-base py-1 bg-gray-50 leading-none">
                        {meeting.date.day}
                      </div>
                      <div className="bg-gray-150 text-gray-405 text-[8px] font-bold py-0.5 leading-none border-t border-gray-100">
                        {meeting.date.weekday}
                      </div>
                    </div>

                    {/* Avatar Initials */}
                    <div className="h-10 w-10 rounded-full bg-brand/10 border border-brand/20 text-brand font-black text-sm flex items-center justify-center flex-shrink-0">
                      {meeting.partnerAvatar}
                    </div>

                    {/* Meeting Content detail */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors leading-tight">
                          Meeting with {meeting.partnerName}
                        </h3>
                        <span className={`px-2 py-0.5 rounded-full font-bold text-[9px] ${
                          meeting.status === 'Confirmed' 
                            ? 'bg-green-50 text-green-700 border border-green-100' 
                            : 'bg-amber-50 text-amber-700 border border-amber-100'
                        }`}>
                          {meeting.status}
                        </span>
                      </div>
                      
                      <p className="text-[11px] text-gray-500 font-medium mt-1 leading-snug">
                        {meeting.partnerTitle} at <span className="font-bold">{meeting.partnerCompany}</span>
                      </p>

                      <div className="flex items-center gap-3 flex-wrap mt-2 text-[10.5px] text-gray-500 font-semibold">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-gray-400" />
                          <span>{meeting.location}</span>
                        </span>
                        <span className="flex items-center gap-1 md:border-l md:border-gray-200 md:pl-3">
                          <Clock className="h-3.5 w-3.5 text-gray-400" />
                          <span>{meeting.time}</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right metadata and buttons */}
                  <div className="flex md:flex-col items-start md:items-end justify-between md:justify-center gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-gray-50 flex-shrink-0">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-gray-400 font-bold block">Booking ID: {meeting.bookingId}</span>
                      <span className="text-[10.5px] text-gray-500 font-medium block mt-0.5">{meeting.mutualConnections} connections in common</span>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto justify-end">
                      <button className="h-8 px-4 rounded-lg border border-brand text-brand hover:bg-brand hover:text-white text-xs font-bold transition-all cursor-pointer bg-white">
                        {meeting.status === 'Confirmed' ? 'View Details' : 'Reschedule'}
                      </button>
                      <button className="h-8 w-8 rounded-lg hover:bg-gray-150 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors cursor-pointer bg-white">
                        <MoreVertical className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  </div>

                </div>
              ))
            ) : (
              <div className="text-center py-10 border border-dashed border-gray-200 rounded-xl text-gray-400 font-bold text-xs">
                No meetings found matching this filter criteria.
              </div>
            )}
          </div>
        </div>

        {/* Past Meetings Center Section */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-base font-black text-gray-900">Past Meetings</h2>
            <button className="text-xs font-bold text-brand hover:underline cursor-pointer">View All</button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {pastMeetings.map((meeting, index) => (
              <div 
                key={index}
                className="bg-white border border-gray-200 rounded-xl p-3.5 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded bg-brand/10 border border-brand/20 text-brand font-black text-xs flex items-center justify-center flex-shrink-0">
                    {meeting.avatar}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-black text-gray-900 truncate leading-snug group-hover:text-brand transition-colors">
                      {meeting.name}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-medium block truncate leading-none mt-0.5">
                      {meeting.title}
                    </span>
                    <span className="text-[9px] text-gray-400 font-semibold block mt-1 leading-none">
                      {meeting.date}
                    </span>
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="bg-green-50 text-green-700 border border-green-100 font-bold text-[9px] px-2 py-0.5 rounded-full">
                    Completed
                  </span>
                  <button className="text-[10px] font-bold text-brand hover:underline flex items-center gap-0.5">
                    <span>Feedback</span>
                    <ChevronRightIcon className="h-3 w-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
