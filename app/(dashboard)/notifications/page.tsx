'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, NotificationItem } from '@/services/api';
import { 
  Bell, Check, Settings, MoreVertical, MessageSquare, Calendar, 
  UserPlus, Building2, ThumbsUp, CheckSquare, Square, ChevronDown,
  Users2
} from 'lucide-react';

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<'All' | 'Connections' | 'Messages' | 'Meetings' | 'Referrals' | 'Companies'>('All');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [allChecked, setAllChecked] = useState(false);

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getNotifications();
        setNotifications(data);
      } catch (err) {
        console.error('Failed to load notifications:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Toggle selection for individual row
  const toggleSelectRow = (id: string) => {
    setSelectedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Toggle select all rows
  const toggleSelectAll = () => {
    if (allChecked) {
      setSelectedIds({});
    } else {
      const allIds: Record<string, boolean> = {};
      notifications.forEach(n => {
        allIds[n.id] = true;
      });
      setSelectedIds(allIds);
    }
    setAllChecked(!allChecked);
  };

  // Mark selected notifications as read
  const markAsRead = () => {
    setNotifications(prev => prev.map(n => {
      if (selectedIds[n.id] || allChecked) {
        return { ...n, isUnread: false };
      }
      return n;
    }));
    setSelectedIds({});
    setAllChecked(false);
  };

  // Filtering based on sub-tabs
  const filteredNotifications = notifications.filter(n => {
    if (activeTab === 'All') return true;
    return n.category === activeTab;
  });

  // Toggle push/email toggles in sidebar
  const [pushOn, setPushOn] = useState(true);
  const [emailOn, setEmailOn] = useState(true);
  const [smsOn, setSmsOn] = useState(false);

  // Map icon name dynamically
  const getIcon = (name?: string) => {
    if (name === 'Calendar') return Calendar;
    if (name === 'UserPlus') return UserPlus;
    if (name === 'Building2') return Building2;
    if (name === 'ThumbsUp') return ThumbsUp;
    return Bell;
  };

  const getIconColor = (name?: string) => {
    if (name === 'Calendar') return 'bg-purple-50 text-purple-600 border border-purple-105';
    if (name === 'UserPlus') return 'bg-amber-50 text-amber-600 border border-amber-105';
    if (name === 'Building2') return 'bg-green-50 text-green-600 border border-green-105';
    if (name === 'ThumbsUp') return 'bg-blue-50 text-blue-600 border border-blue-105';
    return 'bg-red-50 text-brand border border-red-105';
  };

  // Right sidebar component for Notifications
  const NotificationsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Notification Summary Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Notification Summary</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All</button>
        </div>

        <div className="grid grid-cols-2 gap-3.5">
          {[
            { label: 'Connections', count: 3, icon: Users2, color: 'bg-blue-50 text-blue-600 border border-blue-100' },
            { label: 'Messages', count: 2, icon: MessageSquare, color: 'bg-pink-50 text-pink-600 border border-pink-100' },
            { label: 'Meetings', count: 1, icon: Calendar, color: 'bg-purple-50 text-purple-600 border border-purple-100' },
            { label: 'Referrals', count: 1, icon: UserPlus, color: 'bg-amber-50 text-amber-600 border border-amber-100' },
            { label: 'Companies', count: 1, icon: Building2, color: 'bg-green-50 text-green-600 border border-green-100' },
            { label: 'System Alerts', count: 0, icon: Bell, color: 'bg-gray-50 text-gray-400 border border-gray-100' }
          ].map((stat, idx) => (
            <div key={idx} className="p-3 border border-gray-100 rounded-xl flex items-center gap-2.5">
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                <stat.icon className="h-4 w-4" />
              </div>
              <div>
                <span className="block text-sm font-black text-gray-950 leading-none">{stat.count}</span>
                <span className="text-[9.5px] text-gray-450 block font-semibold mt-1 leading-none">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Activity Highlights */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-sm font-black text-gray-900">Activity Highlights</h3>
          <button className="text-[10px] font-bold text-brand hover:underline cursor-pointer">View All Activity</button>
        </div>

        <div className="space-y-3.5">
          {[
            { text: 'Neha Verma accepted connection request', time: '5m ago', avatar: 'NV' },
            { text: 'Rahul Mehta sent you a message', time: '25m ago', avatar: 'RM' },
            { text: 'Vivek Singh meeting scheduled', time: '1h ago', avatar: 'VS' }
          ].map((act, idx) => (
            <div key={idx} className="flex gap-3 text-xs">
              <div className="h-7 w-7 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-[9px] flex-shrink-0">
                {act.avatar}
              </div>
              <div className="min-w-0">
                <p className="font-bold text-gray-800 leading-snug truncate">{act.text}</p>
                <span className="text-[9.5px] text-gray-400 font-bold block mt-0.5">{act.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Notification Settings */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-sm font-black text-gray-900 mb-4">Notification Settings</h3>

        <div className="space-y-4">
          {[
            { label: 'Push Notifications', value: pushOn, setter: setPushOn },
            { label: 'Email Notifications', value: emailOn, setter: setEmailOn },
            { label: 'SMS Notifications', value: smsOn, setter: setSmsOn }
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between text-xs font-bold text-gray-700">
              <span>{item.label}</span>
              <div className="flex items-center gap-1.5 text-gray-400">
                <span className="text-[10px] text-gray-500 font-bold">{item.value ? 'On' : 'Off'}</span>
                <button 
                  onClick={() => item.setter(!item.value)}
                  className={`w-8 h-4 rounded-full transition-colors relative cursor-pointer ${
                    item.value ? 'bg-brand' : 'bg-gray-200'
                  }`}
                >
                  <div className={`w-3.5 h-3.5 rounded-full bg-white absolute top-0.25 transition-all shadow-xs ${
                    item.value ? 'right-0.25' : 'left-0.25'
                  }`} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between items-center text-xs font-bold text-gray-700 hover:text-brand cursor-pointer">
          <span>Notification Preferences</span>
          <Check className="h-4 w-4 text-gray-400" />
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<NotificationsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title blocks */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Notifications</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Stay updated with what's important in your network.
          </p>
        </div>

        {/* Top category filters bar */}
        <div className="border-b border-gray-200 flex gap-4">
          {[
            { key: 'All', label: 'All (8)' },
            { key: 'Connections', label: 'Connections (3)' },
            { key: 'Messages', label: 'Messages (2)' },
            { key: 'Meetings', label: 'Meetings (1)' },
            { key: 'Referrals', label: 'Referrals (1)' },
            { key: 'Companies', label: 'Companies (1)' }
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

        {/* Control toolbar panel */}
        <div className="bg-white border border-gray-200 rounded-xl p-3 shadow-xs flex items-center justify-between gap-4">
          <button 
            onClick={toggleSelectAll}
            className="flex items-center gap-2 text-xs font-bold text-gray-700 hover:text-brand cursor-pointer select-none bg-transparent border-0 p-0"
          >
            {allChecked ? <CheckSquare className="h-4 w-4 text-brand" /> : <Square className="h-4 w-4 text-gray-400" />}
            <span>Mark all as read</span>
          </button>

          <div className="flex items-center gap-2">
            <button 
              onClick={markAsRead}
              className="h-8.5 px-3 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-white"
            >
              <Check className="h-4 w-4" />
              <span>Mark as read</span>
            </button>
            
            <button className="h-8.5 px-3 rounded-lg border border-gray-200 hover:border-brand hover:bg-brand/5 text-gray-700 hover:text-brand text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 bg-white">
              <Settings className="h-4 w-4" />
              <span>Notification Settings</span>
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Notifications Feed */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm divide-y divide-gray-50">
          {isLoading ? (
            // Loading Skeletons
            Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="flex gap-4 py-4.5 px-2 animate-pulse">
                <div className="h-4.5 w-4.5 bg-gray-200 rounded mt-1 flex-shrink-0" />
                <div className="h-9 w-9 bg-gray-200 rounded-full flex-shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 w-1/3 bg-gray-200 rounded" />
                  <div className="h-3 w-2/3 bg-gray-200 rounded" />
                </div>
                <div className="h-4 bg-gray-200 rounded w-10 flex-shrink-0" />
              </div>
            ))
          ) : filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif) => {
              const isChecked = !!selectedIds[notif.id];
              const CustomIcon = getIcon(notif.iconName);
              const customColor = getIconColor(notif.iconName);

              return (
                <div 
                  key={notif.id}
                  className={`flex gap-4 py-4.5 px-2 hover:bg-gray-50/30 transition-all rounded-xl first:mt-0 relative ${
                    notif.isUnread ? 'bg-brand/5/10' : ''
                  }`}
                >
                  {/* Left row selector Checkbox */}
                  <button 
                    onClick={() => toggleSelectRow(notif.id)}
                    className="flex-shrink-0 text-gray-400 hover:text-brand cursor-pointer mt-1 bg-transparent border-0 p-0"
                  >
                    {isChecked ? <CheckSquare className="h-4.5 w-4.5 text-brand" /> : <Square className="h-4.5 w-4.5" />}
                  </button>

                  {/* Left profile avatar or styled icon */}
                  <div className="flex-shrink-0">
                    {notif.avatarText ? (
                      <div className="h-9 w-9 rounded-full bg-brand/10 text-brand flex items-center justify-center font-black text-xs relative">
                        {notif.avatarText}
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 bg-green-500 rounded-full border border-white" />
                      </div>
                    ) : notif.iconName ? (
                      <div className={`h-9 w-9 rounded-full flex items-center justify-center flex-shrink-0 ${customColor}`}>
                        <CustomIcon className="h-4.5 w-4.5" />
                      </div>
                    ) : null}
                  </div>

                  {/* Body textual information */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs text-gray-900 leading-relaxed ${notif.isUnread ? 'font-black' : 'font-semibold'}`}>
                      {notif.text}
                    </p>
                    {notif.subtext && (
                      <p className="text-[11px] text-gray-500 font-medium mt-1 leading-normal">
                        {notif.subtext}
                      </p>
                    )}
                    {notif.mutualCount && (
                      <div className="flex items-center gap-1.5 mt-2">
                        <div className="flex items-center -space-x-1.5">
                          <div className="h-5 w-5 rounded-full border border-white bg-blue-100 text-[7px] font-black text-blue-700 flex items-center justify-center">HK</div>
                          <div className="h-5 w-5 rounded-full border border-white bg-green-100 text-[7px] font-black text-green-700 flex items-center justify-center">PS</div>
                        </div>
                        <span className="text-[10px] text-gray-400 font-bold">{notif.mutualCount} mutual connections</span>
                      </div>
                    )}
                  </div>

                  {/* Right metadata controls */}
                  <div className="flex items-center gap-3.5 flex-shrink-0">
                    <span className="text-[10px] text-gray-400 font-bold whitespace-nowrap">{notif.time}</span>
                    
                    {/* Unread indicator circle dot */}
                    {notif.isUnread && (
                      <span className="h-2 w-2 bg-brand rounded-full flex-shrink-0" />
                    )}

                    <button className="h-7 w-7 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors cursor-pointer bg-white border border-gray-50">
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>

                </div>
              );
            })
          ) : (
            <div className="text-center py-10 border border-dashed border-gray-250 rounded-xl text-gray-400 font-bold text-xs">
              No notifications found matching this category.
            </div>
          )}
        </div>

        {/* Load More notifications dropdown CTA button */}
        <button className="w-full h-10 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-white">
          <span>Load More Notifications</span>
          <ChevronDown className="h-4 w-4" />
        </button>

      </div>
    </AppLayout>
  );
}
