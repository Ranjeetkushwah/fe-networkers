'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, OnlineMeeting } from '@/services/api';
import { 
  Video, Calendar, Clock, Copy, ArrowRight, CheckCircle2, 
  HelpCircle, Wifi, Volume2, Camera, MoreVertical, Keyboard
} from 'lucide-react';

export default function OnlineMeetingsPage() {
  const [activeSubTab, setActiveSubTab] = useState<'upcoming' | 'ongoing' | 'past'>('upcoming');
  const [copiedLink, setCopiedLink] = useState(false);
  const [meetingCode, setMeetingCode] = useState('');
  const [meetings, setMeetings] = useState<OnlineMeeting[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const subTabs = [
    { id: 'upcoming', label: 'Upcoming' },
    { id: 'ongoing', label: 'Ongoing' },
    { id: 'past', label: 'Past Meetings' },
  ] as const;

  // Fetch online meetings on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getOnlineMeetings();
        setMeetings(data);
      } catch (err) {
        console.error('Failed to load online meetings:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  const handleCopyLink = () => {
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Filter meetings based on tab (simulate past/ongoing)
  const filteredMeetings = meetings.filter(meet => {
    if (activeSubTab === 'past') return false; // Emulating empty past meetings
    if (activeSubTab === 'ongoing') return false; // Emulating empty ongoing meetings
    return true; // upcoming
  });

  // Next online meeting details (take first upcoming)
  const nextMeeting = meetings[0];

  // Right Sidebar for Online Meetings
  const RightSidebar = () => (
    <div className="space-y-6">
      
      {/* Next Online Meeting Card */}
      <div className="bg-white border border-gray-200 rounded-xl p-4.5 shadow-xs text-center flex flex-col items-center">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Your Next Online Meeting</h3>
        
        {isLoading ? (
          <div className="animate-pulse space-y-3.5 w-full flex flex-col items-center">
            <div className="h-16 w-16 bg-gray-150 rounded-2xl" />
            <div className="h-5 bg-gray-150 rounded w-2/3" />
            <div className="h-3 bg-gray-100 rounded w-1/2" />
            <div className="h-10 bg-gray-150 rounded w-full mt-3" />
          </div>
        ) : nextMeeting ? (
          <>
            {/* Visual Calendar Box */}
            <div className="h-16 w-16 bg-red-50 rounded-2xl flex items-center justify-center border border-red-100 text-brand mb-4">
              <Calendar className="h-8 w-8 text-brand" />
            </div>

            {/* Date & Time */}
            <div className="flex items-center gap-1.5 bg-red-50 border border-red-100 text-brand font-black text-[10px] px-2.5 py-0.5 rounded-full mb-3">
              <span>{nextMeeting.month} {nextMeeting.day} {nextMeeting.weekday}</span>
              <span>•</span>
              <span>{nextMeeting.time} ({nextMeeting.duration})</span>
            </div>

            <h4 className="text-sm font-black text-gray-900 leading-snug">{nextMeeting.title}</h4>
            <span className="text-[11px] text-gray-500 font-medium mt-1">{nextMeeting.participants}</span>
            
            <span className="bg-red-50 text-brand border border-red-100 font-bold text-[9px] px-2 py-0.5 rounded-md mt-2.5">
              {nextMeeting.tag}
            </span>

            <button className="w-full mt-5 h-10 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md border-0">
              <Video className="h-4 w-4" />
              <span>Join Meeting</span>
            </button>

            <button className="w-full mt-2 h-9 border border-gray-200 hover:border-gray-300 text-gray-700 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer bg-white">
              <Calendar className="h-3.5 w-3.5 text-gray-400" />
              <span>Add to Calendar</span>
            </button>
          </>
        ) : (
          <p className="text-xs text-gray-400 py-4">No upcoming meetings.</p>
        )}
      </div>

      {/* Benefits checklist */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3">Benefits of Online Meetings</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-2.5 text-xs font-bold text-gray-800">
            <CheckCircle2 className="h-4.5 w-4.5 text-brand fill-red-50 flex-shrink-0" />
            <span className="text-gray-700 font-semibold leading-tight">Save time and travel</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs font-bold text-gray-800">
            <CheckCircle2 className="h-4.5 w-4.5 text-brand fill-red-50 flex-shrink-0" />
            <span className="text-gray-700 font-semibold leading-tight">Discuss requirements in detail</span>
          </div>
          <div className="flex items-start gap-2.5 text-xs font-bold text-gray-800">
            <CheckCircle2 className="h-4.5 w-4.5 text-brand fill-red-50 flex-shrink-0" />
            <span className="text-gray-700 font-semibold leading-tight">Build stronger connections</span>
          </div>
        </div>
      </div>

      {/* Meeting Tips */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3.5">Meeting Tips</h3>
        <div className="space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><Wifi className="h-4 w-4" /></div>
            <span className="text-[11px] text-gray-600 font-medium leading-snug">Use a good internet connection</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-7 w-7 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100"><Volume2 className="h-4 w-4" /></div>
            <span className="text-[11px] text-gray-600 font-medium leading-snug">Join from a quiet place</span>
          </div>
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<RightSidebar />}>
      <div className="space-y-6">
        
        {/* Header Block */}
        <div>
          <h1 className="text-xl font-black text-gray-900 leading-none">Online Meetings</h1>
          <p className="text-xs text-gray-500 font-medium mt-1.5 leading-relaxed">
            Connect online before meeting offline. Discuss, collaborate and build strong business relationships.
          </p>
        </div>

        {/* Tab Selection */}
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

        {activeSubTab === 'upcoming' || filteredMeetings.length > 0 ? (
          <>
            {/* Meetings Lists */}
            <div className="space-y-4">
              <h2 className="text-sm font-black text-gray-900 mb-1">Upcoming Online Meetings</h2>
              
              {isLoading ? (
                Array.from({ length: 2 }).map((_, idx) => (
                  <div key={idx} className="bg-white border border-gray-200 rounded-xl p-4.5 shadow-2xs animate-pulse flex flex-col md:flex-row gap-4 justify-between">
                    <div className="flex items-start gap-4 flex-1">
                      <div className="h-12 w-12 bg-gray-150 rounded-lg flex-shrink-0" />
                      <div className="h-7.5 w-12 bg-gray-150 rounded-full flex-shrink-0" />
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="h-3.5 bg-gray-150 rounded w-1/3" />
                        <div className="h-2.5 bg-gray-100 rounded w-1/2" />
                        <div className="h-2.5 bg-gray-100 rounded w-5/6" />
                      </div>
                    </div>
                    <div className="h-8 bg-gray-150 rounded w-36 flex-shrink-0" />
                  </div>
                ))
              ) : filteredMeetings.length > 0 ? (
                filteredMeetings.map((meet) => (
                  <div key={meet.id} className="bg-white border border-gray-200 hover:border-brand/20 rounded-xl p-4.5 shadow-2xs hover:shadow-xs transition-all flex flex-col md:flex-row gap-4 items-start md:items-stretch justify-between group">
                    
                    {/* Left Column: Calendar block & Avatars */}
                    <div className="flex items-start gap-4">
                      
                      {/* Date Block */}
                      <div className="flex-shrink-0 text-center w-12 border border-red-100 rounded-lg overflow-hidden">
                        <div className="bg-brand text-white text-[8px] font-extrabold uppercase py-0.5 tracking-wider leading-none">
                          {meet.month}
                        </div>
                        <div className="text-gray-900 font-black text-base py-1 bg-gray-50 leading-none">
                          {meet.day}
                        </div>
                        <div className="text-[8px] text-gray-450 font-bold uppercase pb-0.5 leading-none bg-gray-50">
                          {meet.weekday}
                        </div>
                      </div>

                      {/* Pair Avatars */}
                      <div className="flex items-center -space-x-1.5 bg-gray-50 p-1.5 rounded-lg border border-gray-100 flex-shrink-0">
                        <div className="h-7.5 w-7.5 rounded-full border border-white bg-brand text-white text-[9px] font-bold flex items-center justify-center">
                          {meet.avatars[0]}
                        </div>
                        <div className="h-7.5 w-7.5 rounded-full border border-white bg-gray-200 text-gray-700 text-[9px] font-bold flex items-center justify-center">
                          {meet.avatars[1]}
                        </div>
                      </div>

                      {/* Middle details */}
                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md leading-none border ${
                            meet.tagType === 'red' ? 'bg-red-50 text-brand border-red-100' :
                            meet.tagType === 'purple' ? 'bg-purple-50 text-purple-655 border-purple-100' :
                            'bg-blue-50 text-blue-655 border-blue-100'
                          }`}>
                            {meet.tag}
                          </span>
                        </div>
                        <h3 className="text-xs font-black text-gray-900 group-hover:text-brand transition-colors leading-snug">
                          {meet.title}
                        </h3>
                        <span className="text-[10px] text-gray-500 block leading-tight font-medium">
                          {meet.participants}
                        </span>
                        <p className="text-[11px] text-gray-400 leading-normal line-clamp-1">
                          {meet.desc}
                        </p>
                      </div>

                    </div>

                    {/* Right Column: Starts in indicator, Join CTA, Meeting ID */}
                    <div className="flex flex-col justify-between items-end border-t md:border-t-0 md:border-l border-gray-100 pt-3 md:pt-0 md:pl-5 flex-shrink-0 md:w-52 text-right">
                      
                      <div className="w-full flex md:flex-col items-center md:items-end justify-between text-right">
                        <span className="text-amber-600 font-extrabold text-[10px] block leading-none">{meet.startsIn}</span>
                        <span className="text-[10px] text-gray-450 font-semibold mt-1 block">{meet.time} ({meet.duration})</span>
                      </div>

                      {/* Button and options */}
                      <div className="w-full flex items-center gap-1.5 mt-4 md:mt-0 flex-shrink-0">
                        <button className="flex-1 h-8 px-3 rounded-lg border border-brand text-brand hover:bg-brand hover:text-white text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer bg-white">
                          <Video className="h-3.5 w-3.5" />
                          <span>Join Meeting</span>
                        </button>
                        <button className="h-8 w-8 rounded-lg hover:bg-gray-50 text-gray-400 hover:text-gray-600 flex items-center justify-center border border-gray-200 transition-colors cursor-pointer bg-white">
                          <MoreVertical className="h-4 w-4" />
                        </button>
                      </div>

                      <span className="text-[9px] text-gray-400 font-bold block mt-1">Meeting ID: {meet.id}</span>

                    </div>

                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs bg-white">
                  No upcoming meetings.
                </div>
              )}
            </div>

            {/* Instant Meeting Rooms */}
            <div className="pt-4 border-t border-gray-100">
              <h2 className="text-sm font-black text-gray-900 mb-1">Instant Meeting Rooms</h2>
              <p className="text-[11px] text-gray-400 font-semibold mb-4">Start an instant meeting or join with a meeting code.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                
                {/* Create box */}
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs space-y-3.5">
                  <div>
                    <h3 className="text-xs font-black text-gray-900">Create Instant Meeting</h3>
                    <p className="text-[11px] text-gray-500 font-medium mt-0.5">Start a meeting instantly and invite others.</p>
                  </div>
                  
                  <button className="w-full h-10 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md border-0">
                    <Video className="h-4 w-4" />
                    <span>Start Instant Meeting</span>
                  </button>

                  <div className="flex items-center justify-between gap-2 p-2 bg-gray-50 rounded-lg border border-gray-100 text-xs">
                    <span className="text-[11px] text-gray-500 font-medium truncate flex-1 pl-1">networkers.com/room/instant-nm-2025</span>
                    <button 
                      onClick={handleCopyLink}
                      className="h-7 px-3 rounded bg-white hover:bg-gray-50 border border-gray-200 text-gray-600 hover:text-gray-800 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer flex-shrink-0"
                    >
                      <Copy className="h-3 w-3" />
                      <span>{copiedLink ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Join box */}
                <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-2xs space-y-3.5">
                  <div>
                    <h3 className="text-xs font-black text-gray-900">Join with Meeting Code</h3>
                    <p className="text-[11px] text-gray-500 font-medium mt-0.5">Enter meeting code to join any ongoing meeting.</p>
                  </div>

                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                      <Keyboard className="h-4.5 w-4.5" />
                    </div>
                    <input 
                      type="text" 
                      placeholder="Enter meeting code"
                      value={meetingCode}
                      onChange={(e) => setMeetingCode(e.target.value)}
                      className="w-full h-10 rounded-lg border border-gray-200 pl-10 pr-4 text-xs text-gray-900 outline-none hover:border-gray-300 focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all bg-gray-50"
                    />
                  </div>

                  <button className="w-full h-10 bg-brand hover:bg-brand-hover text-white text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-md border-0">
                    Join Meeting
                  </button>
                </div>

              </div>
            </div>
          </>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-3xs">
            <Video className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-sm font-black text-gray-800">Meeting Room</h3>
            <p className="text-xs text-gray-400 max-w-xs mx-auto mt-1.5 leading-relaxed">
              No meetings currently scheduled in this folder. Head back to 'Upcoming' to manage active rooms!
            </p>
            <button 
              onClick={() => setActiveSubTab('upcoming')} 
              className="mt-4 px-4 h-9 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all cursor-pointer border-0"
            >
              Check Upcoming Meetings
            </button>
          </div>
        )}

      </div>
    </AppLayout>
  );
}
