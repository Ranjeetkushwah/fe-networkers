'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, UserProfile, ConnectionItem } from '@/services/api';
import { 
  User, CheckCircle, Edit3, ExternalLink, Calendar, MapPin, Building,
  Star, Briefcase, RefreshCw, Layers, Award, FileText, Check, ChevronRight,
  TrendingUp, StarIcon, Clock, Users, ArrowUpRight, MessageSquare
} from 'lucide-react';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<'About' | 'Portfolio' | 'Requirements' | 'Referrals' | 'Connections' | 'Followers' | 'Reviews'>('About');
  const [availability, setAvailability] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [topConnections, setTopConnections] = useState<ConnectionItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch dynamic data from mock API services
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const [profileData, connectionsData] = await Promise.all([
          api.getUserProfile(),
          api.getConnections()
        ]);
        setProfile(profileData);
        // Take first 3 connections as top connections
        setTopConnections(connectionsData.slice(0, 3));
      } catch (err) {
        console.error('Failed to load profile data:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Helper to map icon name to Lucide Icon
  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase': return Briefcase;
      case 'Layers': return Layers;
      case 'TrendingUp': return TrendingUp;
      case 'Award': return Award;
      default: return Briefcase;
    }
  };

  // Helper to resolve activity icon
  const getActivityIcon = (text: string) => {
    if (text.toLowerCase().includes('requirement')) return FileText;
    if (text.toLowerCase().includes('connected')) return Users;
    return Check;
  };

  // Right sidebar component for Profile
  const ProfileRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Profile Completion progress ring widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm text-center">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Profile Completion</h3>
        
        <div className="flex items-center gap-4 text-left">
          {/* Progress circle */}
          <div className="relative h-16 w-16 flex-shrink-0 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" className="text-gray-100" strokeWidth="5" stroke="currentColor" fill="transparent" />
              <circle cx="32" cy="32" r="28" className="text-brand" strokeWidth="5" strokeDasharray="175" strokeDashoffset="26" strokeLinecap="round" stroke="currentColor" fill="transparent" />
            </svg>
            <span className="absolute text-xs font-black text-gray-900">85%</span>
          </div>

          <div>
            <h4 className="text-xs font-black text-gray-900">You're almost there!</h4>
            <p className="text-[10px] text-gray-450 font-semibold mt-0.5 leading-normal">Complete your profile to get more visibility in matches.</p>
          </div>
        </div>

        {/* Checklist */}
        <div className="w-full mt-4 space-y-2 border-t border-gray-100 pt-3.5 text-left text-[11px] font-semibold text-gray-600">
          {[
            { label: 'Basic Information', done: true },
            { label: 'Profile Photo', done: true },
            { label: 'Company Details', done: true },
            { label: 'Skills & Expertise', done: true },
            { label: 'Portfolio', done: false },
            { label: 'Add Certificates', done: false }
          ].map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className={item.done ? 'text-gray-500 font-medium' : 'text-gray-800'}>{item.label}</span>
              <div className={`h-4.5 w-4.5 rounded-full flex items-center justify-center border ${
                item.done ? 'bg-green-50 border-green-200 text-green-600' : 'border-gray-250 bg-white'
              }`}>
                {item.done && <Check className="h-3 w-3" />}
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 h-9 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer">
          Complete Profile
        </button>
      </div>

      {/* Recent Reviews Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Recent Reviews</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-4">
          {[
            { 
              name: 'Rahul Mehta', 
              role: 'Project Manager', 
              stars: 5, 
              text: 'Excellent professional! Delivered our commercial project on time with great quality.',
              time: '2 weeks ago',
              avatar: 'RM'
            },
            { 
              name: 'Vivek Singh', 
              role: 'Interior Designer', 
              stars: 5, 
              text: 'Great experience working together. Highly recommended!',
              time: '1 month ago',
              avatar: 'VS'
            }
          ].map((rev, idx) => (
            <div key={idx} className="text-xs space-y-1.5 pb-3.5 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="flex gap-2.5 items-center">
                <div className="h-7 w-7 rounded-full bg-brand/10 text-brand flex items-center justify-center font-bold text-[9px] flex-shrink-0">
                  {rev.avatar}
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="font-black text-gray-800 leading-snug truncate">{rev.name}</h4>
                  <span className="text-[9.5px] text-gray-400 font-semibold block leading-none">{rev.role}</span>
                </div>
                
                {/* Gold Stars */}
                <div className="flex text-yellow-500 gap-0.5">
                  {Array.from({ length: rev.stars }).map((_, i) => (
                    <StarIcon key={i} className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
              </div>
              <p className="text-[10.5px] text-gray-500 font-medium leading-normal italic pl-1">
                "{rev.text}"
              </p>
              <span className="text-[9px] text-gray-400 font-bold block text-right mt-1">{rev.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* My Top Connections chat links */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">My Top Connections</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="space-y-3.5">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex justify-between items-center animate-pulse gap-3">
                <div className="flex gap-2.5 items-center flex-1">
                  <div className="h-8.5 w-8.5 rounded-full bg-gray-150 flex-shrink-0" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3 bg-gray-150 rounded w-1/2" />
                    <div className="h-2 bg-gray-100 rounded w-1/3" />
                  </div>
                </div>
                <div className="h-7 w-7 rounded-lg bg-gray-150 flex-shrink-0" />
              </div>
            ))
          ) : topConnections.length > 0 ? (
            topConnections.map((conn, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs gap-3">
                <div className="flex gap-2.5 items-center min-w-0">
                  <div className="h-8.5 w-8.5 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-[10px] flex-shrink-0">
                    {conn.avatarText}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-black text-gray-800 leading-snug truncate">{conn.name}</h4>
                    <span className="text-[9.5px] text-gray-405 font-bold block mt-0.5 leading-none">{conn.role}</span>
                  </div>
                </div>

                <button className="h-7 w-7 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-400 hover:text-brand flex items-center justify-center transition-all cursor-pointer bg-white">
                  <MessageSquare className="h-3.5 w-3.5" />
                </button>
              </div>
            ))
          ) : (
            <div className="text-center py-2 text-xs font-bold text-gray-400">
              No top connections to display.
            </div>
          )}
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<ProfileRightSidebar />}>
      <div className="space-y-6">
        
        {/* Banner Cover area */}
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm relative">
          {/* Cover photo background (premium gradient mesh block) */}
          <div className="h-44 bg-gradient-to-r from-red-800 via-brand to-rose-900 relative">
            <div className="absolute inset-0 bg-black/10 opacity-30" />
          </div>

          {/* Profile basic row layout overlap */}
          <div className="px-6 pb-6 relative z-10">
            {isLoading ? (
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-11 animate-pulse">
                <div className="flex flex-col md:flex-row md:items-end gap-4 min-w-0 flex-1">
                  <div className="h-24 w-24 rounded-full bg-gray-200 border-4 border-white shadow-md flex-shrink-0" />
                  <div className="space-y-2 flex-1 md:mb-1">
                    <div className="h-5 bg-gray-200 rounded w-1/3" />
                    <div className="h-3.5 bg-gray-200 rounded w-1/4" />
                    <div className="h-2.5 bg-gray-150 rounded w-1/2 mt-3" />
                  </div>
                </div>
                <div className="h-8.5 bg-gray-200 rounded w-36 flex-shrink-0" />
              </div>
            ) : profile ? (
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-11">
                
                {/* Picture + Info */}
                <div className="flex flex-col md:flex-row md:items-end gap-4 min-w-0">
                  <div className="h-24 w-24 rounded-full bg-brand/10 border-4 border-white shadow-md flex items-center justify-center text-brand font-black text-3xl relative flex-shrink-0">
                    {profile.name.split(' ').map(n => n[0]).join('')}
                    <span className="absolute bottom-1 right-1 h-4 w-4 bg-green-500 rounded-full border-2 border-white" />
                  </div>

                  <div className="min-w-0 md:mb-1">
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-black text-gray-900 leading-none">{profile.name}</h1>
                      <CheckCircle className="h-5 w-5 text-green-600 fill-green-50" />
                    </div>
                    <p className="text-xs font-bold text-gray-500 mt-1">{profile.role}</p>
                    
                    <div className="flex items-center gap-3.5 mt-2.5 text-[10.5px] text-gray-450 font-bold flex-wrap">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-gray-400" />
                        <span>{profile.location}</span>
                      </span>
                      <span className="flex items-center gap-1 md:border-l md:border-gray-200 md:pl-3.5">
                        <ExternalLink className="h-3.5 w-3.5 text-gray-400" />
                        <a href={`https://${profile.website}`} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {profile.website}
                        </a>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cover primary CTA controls */}
                <div className="flex gap-2 flex-shrink-0 md:mb-1">
                  <button className="h-8.5 px-4 rounded-lg border border-gray-200 hover:border-brand text-gray-700 hover:text-brand bg-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-sm">
                    <Edit3 className="h-4 w-4" />
                    <span>Edit Profile</span>
                  </button>
                  
                  <button className="h-8.5 px-4 rounded-lg bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 shadow-md">
                    <span>View Public Profile</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>

              </div>
            ) : null}
          </div>

          {/* Stats bar counts ribbon */}
          <div className="border-t border-gray-100 bg-gray-50 p-4.5 grid grid-cols-5 text-center text-xs divide-x divide-gray-150">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="animate-pulse space-y-1.5">
                  <div className="h-4 bg-gray-200 rounded mx-auto w-12" />
                  <div className="h-2.5 bg-gray-150 rounded mx-auto w-16" />
                </div>
              ))
            ) : profile ? (
              <>
                <div>
                  <span className="block text-base font-black text-gray-900 leading-none">{profile.connectionsCount}</span>
                  <span className="text-[9.5px] text-gray-400 font-bold uppercase tracking-wider mt-1 block">Connections</span>
                </div>
                <div>
                  <span className="block text-base font-black text-gray-900 leading-none">{(profile.followersCount / 1000).toFixed(1)}K</span>
                  <span className="text-[9.5px] text-gray-400 font-bold uppercase tracking-wider mt-1 block">Followers</span>
                </div>
                <div>
                  <span className="block text-base font-black text-gray-900 leading-none">{profile.requirementsCount}</span>
                  <span className="text-[9.5px] text-gray-400 font-bold uppercase tracking-wider mt-1 block">Requirements</span>
                </div>
                <div>
                  <span className="block text-base font-black text-gray-900 leading-none">{profile.referralsCount}</span>
                  <span className="text-[9.5px] text-gray-400 font-bold uppercase tracking-wider mt-1 block">Referrals</span>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div className="flex items-center gap-1 leading-none">
                    <span className="text-base font-black text-gray-955">{profile.trustScore}</span>
                    <span className="text-gray-400 font-bold">/5</span>
                  </div>
                  <div className="flex text-yellow-500 gap-0.5 mt-0.75">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="h-2.5 w-2.5 fill-yellow-500 text-yellow-500" />
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </div>

        </div>

        {/* Tab filters navigation bar */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'About', label: 'About' },
            { key: 'Portfolio', label: 'Portfolio' },
            { key: 'Requirements', label: 'Requirements' },
            { key: 'Referrals', label: 'Referrals' },
            { key: 'Connections', label: 'Connections' },
            { key: 'Followers', label: 'Followers' },
            { key: 'Reviews', label: 'Reviews' }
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

        {/* About workspace contents matching the design visually */}
        {activeTab === 'About' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left Content column */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* About Me panel */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-gray-900">About Me</h3>
                {isLoading ? (
                  <div className="space-y-2.5 animate-pulse">
                    <div className="h-3 bg-gray-150 rounded w-full" />
                    <div className="h-3 bg-gray-150 rounded w-full" />
                    <div className="h-3 bg-gray-155 rounded w-2/3" />
                  </div>
                ) : profile ? (
                  <>
                    <p className="text-xs text-gray-500 font-semibold leading-relaxed">
                      {profile.aboutMe}
                    </p>

                    {/* Info parameters table */}
                    <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-gray-50 pt-4.5 text-xs">
                      {[
                        { label: 'Industry', val: profile.industry, icon: Briefcase },
                        { label: 'Team Size', val: profile.teamSize, icon: Users },
                        { label: 'Company', val: profile.companyName, icon: Building },
                        { label: 'Website', val: profile.website, icon: ExternalLink },
                        { label: 'Founded', val: profile.founded, icon: Calendar },
                        { label: 'Email', val: profile.email, icon: User }
                      ].map((field, idx) => (
                        <div key={idx} className="flex gap-3">
                          <field.icon className="h-4.5 w-4.5 text-gray-400 flex-shrink-0" />
                          <div>
                            <span className="text-[10px] text-gray-400 font-bold block uppercase">{field.label}</span>
                            <span className="text-xs font-black text-gray-800 block mt-0.5 leading-snug">{field.val}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>

              {/* Skills and tags */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-gray-900">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2 text-xs font-bold text-gray-700">
                  {isLoading ? (
                    Array.from({ length: 5 }).map((_, idx) => (
                      <div key={idx} className="h-8 w-28 bg-gray-150 border border-gray-100 rounded-lg animate-pulse" />
                    ))
                  ) : profile ? (
                    profile.skills.map((skill, idx) => (
                      <span key={idx} className="px-3.5 py-1.5 rounded-lg border border-gray-150 bg-gray-50 hover:bg-gray-100 hover:border-gray-300 transition-colors">
                        {skill}
                      </span>
                    ))
                  ) : null}
                </div>
              </div>

              {/* Certificates & Licenses */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-gray-900">Certificates & Licenses</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {isLoading ? (
                    Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="p-4 border border-gray-100 rounded-xl h-24 bg-gray-50/10 animate-pulse space-y-2 flex flex-col items-center justify-center">
                        <div className="h-8 w-8 bg-gray-150 rounded-full" />
                        <div className="h-3 bg-gray-150 rounded w-2/3" />
                        <div className="h-2 bg-gray-100 rounded w-1/2" />
                      </div>
                    ))
                  ) : profile ? (
                    profile.certificates.map((item, idx) => (
                      <div key={idx} className="p-4 border border-gray-100 hover:border-brand/20 transition-all rounded-xl bg-gray-50/10 text-center flex flex-col items-center justify-center">
                        <Award className="h-8 w-8 text-brand mb-2.5" />
                        <h4 className="text-xs font-black text-gray-900 leading-snug">{item.label}</h4>
                        <span className="text-[10px] text-gray-455 font-bold block mt-1">{item.desc}</span>
                      </div>
                    ))
                  ) : null}
                </div>
              </div>

              {/* Recent Activities timeline logs */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-black text-gray-900">Recent Activity</h3>
                  <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
                </div>

                <div className="space-y-4.5 text-xs font-medium text-gray-600 pl-2.5 relative border-l border-gray-100 ml-1.5">
                  {isLoading ? (
                    Array.from({ length: 3 }).map((_, idx) => (
                      <div key={idx} className="relative pl-4 space-y-1.5 animate-pulse">
                        <span className="absolute -left-[14.5px] top-1 h-2.5 w-2.5 rounded-full bg-gray-150 ring-4 ring-white" />
                        <div className="h-3 bg-gray-150 rounded w-3/4" />
                        <div className="h-2 bg-gray-100 rounded w-1/4" />
                      </div>
                    ))
                  ) : profile ? (
                    profile.activities.map((item, idx) => {
                      const Icon = getActivityIcon(item.text);
                      return (
                        <div key={idx} className="relative pl-4">
                          {/* Timeline dot circle */}
                          <span className="absolute -left-[14.5px] top-1 h-2.5 w-2.5 rounded-full bg-brand ring-4 ring-white" />
                          <p className="font-bold text-gray-800 leading-relaxed">{item.text}</p>
                          <span className="text-[9.5px] text-gray-400 font-bold block mt-0.75 leading-none">{item.time}</span>
                        </div>
                      );
                    })
                  ) : null}
                </div>
              </div>

            </div>

            {/* Right Highlights & availability column */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Highlights widget panel */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-gray-900">Highlights</h3>
                
                <div className="space-y-4 text-xs">
                  {isLoading ? (
                    Array.from({ length: 4 }).map((_, idx) => (
                      <div key={idx} className="flex gap-3 animate-pulse">
                        <div className="h-8.5 w-8.5 rounded-lg bg-gray-150 flex-shrink-0" />
                        <div className="space-y-1.5 flex-1">
                          <div className="h-2.5 bg-gray-150 rounded w-2/3" />
                          <div className="h-3.5 bg-gray-150 rounded w-1/2" />
                        </div>
                      </div>
                    ))
                  ) : profile ? (
                    profile.highlights.map((hl, idx) => {
                      const Icon = getHighlightIcon(hl.iconName);
                      return (
                        <div key={idx} className="flex gap-3">
                          <div className="h-8.5 w-8.5 rounded-lg bg-gray-50 border border-gray-100 text-gray-400 flex items-center justify-center flex-shrink-0">
                            <Icon className="h-4.5 w-4.5 text-brand" />
                          </div>
                          <div>
                            <span className="text-[10px] text-gray-400 font-bold block uppercase">{hl.label}</span>
                            <span className="text-xs font-black text-gray-900 block mt-0.5 leading-snug">{hl.desc}</span>
                          </div>
                        </div>
                      );
                    })
                  ) : null}
                </div>
              </div>

              {/* Availability panel widget */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm text-center space-y-4">
                <div className="text-left">
                  <h3 className="text-sm font-black text-gray-900">Availability</h3>
                  <span className="bg-green-50 text-green-700 text-[10px] border border-green-150 font-bold px-2 py-0.5 rounded uppercase mt-1.5 inline-block">
                    Available for Projects
                  </span>
                  <p className="text-[10.5px] text-gray-450 font-semibold mt-2.5 leading-relaxed">Open to new business opportunities, consultations, and collaborations.</p>
                </div>
                
                <button 
                  onClick={() => setAvailability(!availability)}
                  className={`w-full py-2.5 rounded-lg text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer text-center block border-0 ${
                    availability ? 'bg-brand hover:bg-brand-hover text-white' : 'bg-gray-100 hover:bg-gray-150 text-gray-700'
                  }`}
                >
                  {availability ? 'Update Availability' : 'Make Available'}
                </button>
              </div>

              {/* Active Requirements List summary */}
              <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm space-y-4">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-black text-gray-900">My Active Requirements</h3>
                  <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
                </div>

                <div className="space-y-3.5">
                  {[
                    { title: 'Commercial Architect', loc: 'Gurugram, Haryana' },
                    { title: 'Civil Contractor', loc: 'Noida, Uttar Pradesh' },
                    { title: 'Interior Designer', loc: 'Gurugram, Haryana' }
                  ].map((req, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs pb-3.5 border-b border-gray-50 last:border-0 last:pb-0">
                      <div className="min-w-0">
                        <h4 className="font-black text-gray-800 truncate leading-snug hover:text-brand cursor-pointer">{req.title}</h4>
                        <span className="text-[9.5px] text-gray-400 font-bold block mt-0.5 leading-none">{req.loc}</span>
                      </div>
                      <span className="bg-green-50 text-green-755 border border-green-100 font-bold text-[9px] px-2 py-0.5 rounded-full flex-shrink-0">
                        Open
                      </span>
                    </div>
                  ))}
                </div>

                <button className="w-full mt-2 h-9 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer bg-white">
                  View All Requirements
                </button>
              </div>

            </div>

          </div>
        ) : (
          <div className="text-center py-14 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
            This section ({activeTab}) is successfully mapped to public profile view. Click **About** to inspect main details.
          </div>
        )}

      </div>
    </AppLayout>
  );
}
