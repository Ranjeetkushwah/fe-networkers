'use client';

import React, { useState, useEffect } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { api, AccountField } from '@/services/api';
import { 
  User, Shield, Bell, Mail, Key, Ban, Database, Eye, Globe, 
  HelpCircle, Trash2, Edit2, Check, X, Download, LogOut, 
  ChevronRight, ShieldCheck
} from 'lucide-react';

export default function SettingsPage() {
  const [activeSubMenu, setActiveSubMenu] = useState('Account Settings');
  const [fields, setFields] = useState<AccountField[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editId, setEditId] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState('');

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      try {
        const data = await api.getSettings();
        setFields(data);
      } catch (err) {
        console.error('Failed to load settings:', err);
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, []);

  // Handle Edit Action
  const startEdit = (id: string, currentValue: string) => {
    setEditId(id);
    setTempValue(currentValue);
  };

  const cancelEdit = () => {
    setEditId(null);
  };

  const saveEdit = (id: string) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, value: tempValue } : f));
    setEditId(null);
  };

  // Submenu items list matching the mockup
  const subMenuItems = [
    { name: 'Account Settings', icon: User },
    { name: 'Profile Settings', icon: User },
    { name: 'Privacy Settings', icon: Shield },
    { name: 'Notification Settings', icon: Bell },
    { name: 'Email Preferences', icon: Mail },
    { name: 'Security', icon: Key },
    { name: 'Blocked Users', icon: Ban },
    { name: 'Data & Storage', icon: Database },
    { name: 'Appearance', icon: Eye },
    { name: 'Language', icon: Globe },
    { name: 'Help & Support', icon: HelpCircle },
    { name: 'Delete Account', icon: Trash2, isDanger: true },
  ];

  // Helper to map icons dynamically in fields listing
  const getFieldIcon = (id: string) => {
    if (id === 'email') return Mail;
    if (id === 'location' || id === 'username') return Globe;
    if (id === 'industry' || id === 'company') return Database;
    return User;
  };

  // Right sidebar widget component for Settings page
  const SettingsRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Account Overview Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm text-center flex flex-col items-center">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4 w-full text-left">Account Overview</h3>
        
        <div className="relative h-16 w-16 rounded-full bg-brand/10 border-2 border-brand/20 flex items-center justify-center text-brand font-black text-xl mb-3">
          AS
          <span className="absolute bottom-0 right-0 h-3.5 w-3.5 bg-green-500 rounded-full border-2 border-white" />
        </div>

        <h4 className="text-sm font-black text-gray-900 leading-snug">Amit Sharma</h4>
        <span className="bg-green-50 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded mt-1.5 uppercase border border-green-100">
          Active
        </span>

        {/* Detailed stats */}
        <div className="w-full mt-4 space-y-2.5 text-left border-t border-gray-100 pt-3.5 text-xs text-gray-600 font-medium">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Member Since</span>
            <span className="text-gray-900 font-bold">15 Jan 2024</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Connections</span>
            <span className="text-gray-900 font-bold">156</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Profile Views</span>
            <span className="text-gray-900 font-bold">8.4K</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Your Plan</span>
            <span className="text-brand font-black">Free Plan</span>
          </div>
        </div>

        {/* Premium Upgrade Button */}
        <button className="w-full mt-4 py-2.5 rounded-lg bg-gradient-to-r from-brand to-red-650 hover:from-brand-hover hover:to-red-700 text-white text-xs font-black transition-all shadow-md active:scale-98 cursor-pointer text-center block">
          👑 Upgrade to Premium
        </button>
      </div>

      {/* Quick Settings Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3.5">Quick Settings</h3>
        <div className="space-y-3 font-semibold text-xs text-gray-700">
          {[
            { label: 'Edit Profile' },
            { label: 'Change Password' },
            { label: 'Two-Factor Authentication', badge: 'Off' },
            { label: 'Email Preferences' },
            { label: 'Notification Preferences' },
            { label: 'Manage Blocked Users' }
          ].map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between hover:text-brand transition-colors text-left py-0.5 cursor-pointer bg-transparent border-0 font-semibold p-0">
              <span>{item.label}</span>
              <div className="flex items-center gap-1.5 text-gray-400">
                {item.badge && <span className="text-[10px] text-gray-500 bg-gray-50 px-2 py-0.5 border border-gray-100 rounded-full font-bold">{item.badge}</span>}
                <ChevronRight className="h-4 w-4" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Need Help? Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm space-y-4">
        <div>
          <h3 className="text-sm font-black text-gray-900">Need Help?</h3>
          <p className="text-[10.5px] text-gray-400 font-semibold mt-0.5 leading-normal">Visit our Help Center for guides and support.</p>
        </div>

        <button className="w-full h-9 rounded-lg border border-brand hover:bg-brand/5 text-brand text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 bg-white">
          <HelpCircle className="h-4 w-4" />
          <span>Visit Help Center</span>
        </button>

        <div className="space-y-3 border-t border-gray-100 pt-3 text-xs">
          <button className="w-full flex items-center justify-between text-left font-bold text-gray-700 hover:text-brand cursor-pointer bg-transparent border-0 p-0">
            <div>
              <span className="block leading-none">Chat with Support</span>
              <span className="text-[9.5px] text-gray-400 block font-semibold mt-1">We typically reply in a few minutes</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>
          
          <button className="w-full flex items-center justify-between text-left font-bold text-gray-700 hover:text-brand cursor-pointer bg-transparent border-0 p-0">
            <div>
              <span className="block leading-none">Email Support</span>
              <span className="text-[9.5px] text-gray-400 block font-semibold mt-1">support@networkers.com</span>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-400" />
          </button>
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<SettingsRightSidebar />}>
      <div className="space-y-6">
        
        {/* Page Title block */}
        <div>
          <h1 className="text-2xl font-black text-gray-900">Settings</h1>
          <p className="text-sm text-gray-500 font-medium mt-1">
            Manage your account settings and preferences.
          </p>
        </div>

        {/* Sub-Layout Wrapper: Left navigation + Main content block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Columns Submenu Menu */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-3.5 shadow-sm space-y-1 flex-shrink-0">
            {subMenuItems.map((item) => {
              const isActive = activeSubMenu === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveSubMenu(item.name)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-bold transition-all text-left cursor-pointer group ${
                    isActive 
                      ? 'bg-brand/5 text-brand border-l-3 border-brand pl-2.5' 
                      : item.isDanger 
                        ? 'text-red-650 hover:bg-red-50'
                        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon className={`h-4.5 w-4.5 flex-shrink-0 transition-transform group-hover:scale-105 ${
                    isActive ? 'text-brand' : 'text-gray-400 group-hover:text-gray-500'
                  }`} />
                  <span className="flex-1 truncate">{item.name}</span>
                </button>
              );
            })}
          </div>

          {/* Right Main Columns Workspace Content */}
          <div className="lg:col-span-8 space-y-6 flex-1 min-w-0">
            
            {/* Account Settings main panel */}
            <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-5">
              <div>
                <h2 className="text-base font-black text-gray-900">{activeSubMenu}</h2>
                <p className="text-xs text-gray-400 font-semibold mt-1">Manage your basic account information and preferences.</p>
              </div>

              {/* Dynamic details listing rows */}
              <div className="space-y-1.5 border-t border-gray-50 pt-3.5">
                {isLoading ? (
                  // Loading Skeletons
                  Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className="flex justify-between items-center py-3 px-2 border-b border-gray-50 animate-pulse">
                      <div className="flex gap-3 items-center flex-1">
                        <div className="h-8.5 w-8.5 bg-gray-200 rounded-lg flex-shrink-0" />
                        <div className="space-y-2 flex-1">
                          <div className="h-3 w-1/4 bg-gray-200 rounded" />
                          <div className="h-3 w-1/3 bg-gray-200 rounded" />
                        </div>
                      </div>
                      <div className="h-6 bg-gray-200 rounded w-12 flex-shrink-0" />
                    </div>
                  ))
                ) : (
                  fields.map((field) => {
                    const isEditing = editId === field.id;
                    const FieldIcon = getFieldIcon(field.id);
                    return (
                      <div 
                        key={field.id}
                        className="flex items-center justify-between gap-4 py-3 px-2 border-b border-gray-50 last:border-0 hover:bg-gray-50/20 transition-all rounded-lg"
                      >
                        <div className="flex items-center gap-3.5 min-w-0 flex-1">
                          <div className="h-8.5 w-8.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0">
                            <FieldIcon className="h-4.5 w-4.5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] text-gray-400 font-bold block">{field.label}</span>
                            
                            {isEditing ? (
                              <input 
                                type="text"
                                value={tempValue}
                                onChange={(e) => setTempValue(e.target.value)}
                                className="mt-1 h-8 rounded border border-gray-300 px-2 text-xs font-semibold text-gray-900 w-full outline-none focus:border-brand focus:ring-1 focus:ring-brand/10 transition-all"
                              />
                            ) : (
                              <span className="text-xs font-black text-gray-800 block mt-0.5 truncate">{field.value}</span>
                            )}
                          </div>
                        </div>

                        {/* Edit controls action */}
                        {field.isEditable && (
                          <div className="flex-shrink-0">
                            {isEditing ? (
                              <div className="flex items-center gap-1.5">
                                <button 
                                  onClick={() => saveEdit(field.id)}
                                  className="h-7 w-7 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 border border-green-200 flex items-center justify-center cursor-pointer transition-colors"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button 
                                  onClick={cancelEdit}
                                  className="h-7 w-7 rounded-lg bg-red-50 text-red-655 hover:bg-red-100 border border-red-200 flex items-center justify-center cursor-pointer transition-colors"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ) : (
                              <button 
                                onClick={() => startEdit(field.id, field.value)}
                                className="h-7 px-3 rounded-lg border border-gray-200 hover:border-brand text-gray-700 hover:text-brand bg-white text-[11px] font-bold transition-all cursor-pointer flex items-center gap-1"
                              >
                                <Edit2 className="h-3 w-3" />
                                <span>Edit</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {/* Membership Plan details block row */}
                <div className="flex items-center justify-between gap-4 py-3 px-2 border-b border-gray-50">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-8.5 w-8.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0">
                      <ShieldCheck className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">Membership Plan</span>
                      <span className="text-xs font-black text-gray-800 block mt-0.5">Free Plan</span>
                    </div>
                  </div>
                  <button className="text-xs font-extrabold text-brand hover:underline cursor-pointer bg-transparent border-0 p-0">Upgrade</button>
                </div>

                {/* Account Status details block row */}
                <div className="flex items-center justify-between gap-4 py-3 px-2">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-8.5 w-8.5 rounded-lg bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 flex-shrink-0">
                      <ShieldCheck className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">Account Status</span>
                      <span className="text-xs font-bold text-green-700 block mt-0.5">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Data CTA card block */}
            <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-black text-gray-900 uppercase tracking-wider block">Download Your Data</h3>
                <span className="text-[10.5px] text-gray-400 font-semibold block mt-1">Get a copy of your data including connections, messages and more.</span>
              </div>
              <button className="h-8.5 px-4 rounded-lg border border-gray-200 hover:border-brand text-gray-700 hover:text-brand bg-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0">
                <Download className="h-4 w-4" />
                <span>Request Data</span>
              </button>
            </div>

            {/* Logout from all devices card block */}
            <div className="bg-white border border-red-100 rounded-2xl p-4.5 shadow-sm flex items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-black text-red-650 uppercase tracking-wider block">Logout from All Devices</h3>
                <span className="text-[10.5px] text-gray-400 font-semibold block mt-1">This will sign you out from all devices except this one.</span>
              </div>
              <button className="h-8.5 px-4 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 bg-white text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 flex-shrink-0">
                <LogOut className="h-4 w-4" />
                <span>Logout All</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </AppLayout>
  );
}
