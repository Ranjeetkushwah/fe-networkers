'use client';

import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { 
  Send, Crown, Building2, Check, X, ShieldCheck, 
  HelpCircle, MessageSquare, ExternalLink, RefreshCw, 
  Lock, ArrowRight, Star, Heart, TrendingUp
} from 'lucide-react';

export default function PremiumPage() {
  const [isYearly, setIsYearly] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Pricing calculations
  const basicPrice = isYearly ? 319 : 399;
  const premiumPrice = isYearly ? 639 : 799;
  const businessPrice = isYearly ? 1279 : 1599;

  // Testimonials database
  const testimonials = [
    {
      name: 'Vivek Singh',
      role: 'Interior Designer',
      text: 'Upgrading to Premium has completely changed the way I network. I get more responses and better opportunities.',
      avatar: 'VS'
    },
    {
      name: 'Neha Verma',
      role: 'Structural Engineer',
      text: 'Highly recommend the Premium plan. The Advanced Profile Insights helped me identify key building partners!',
      avatar: 'NV'
    },
    {
      name: 'Rahul Mehta',
      role: 'Project Manager',
      text: 'The Business plan is amazing for our company team. The verification badge builds massive trust instantly.',
      avatar: 'RM'
    }
  ];

  const nextTestimonial = () => {
    setActiveTestimonial(prev => (prev + 1) % testimonials.length);
  };

  // Right Sidebar for Premium Page
  const PremiumRightSidebar = () => (
    <div className="space-y-6">
      
      {/* Premium vs Basic Comparison Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">Premium vs Basic</h3>
        
        {/* Table Comparison */}
        <div className="space-y-3.5 text-xs">
          
          <div className="grid grid-cols-12 font-black text-gray-400 text-[10px] tracking-wider uppercase border-b border-gray-150 pb-2">
            <span className="col-span-6">Feature</span>
            <span className="col-span-3 text-center">Basic</span>
            <span className="col-span-3 text-center text-brand">Prem.</span>
          </div>

          {[
            { label: 'Unlimited Connections', basic: true, premium: true },
            { label: 'Unlimited Messaging', basic: false, premium: true },
            { label: 'Advanced Profile Insights', basic: false, premium: true },
            { label: 'Company Showcase', basic: false, premium: true },
            { label: 'Featured Requirements', basic: '1', premium: '5' },
            { label: 'Save unlimited items', basic: false, premium: true },
            { label: 'Priority Support', basic: false, premium: true }
          ].map((item, idx) => (
            <div key={idx} className="grid grid-cols-12 py-1.5 border-b border-gray-50 last:border-0 last:pb-0 items-center font-bold text-gray-700">
              <span className="col-span-6 truncate text-gray-600 font-medium">{item.label}</span>
              <span className="col-span-3 flex justify-center text-center">
                {typeof item.basic === 'boolean' ? (
                  item.basic ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <X className="h-4 w-4 text-gray-300" />
                  )
                ) : (
                  <span className="text-[10px] text-gray-500">{item.basic}</span>
                )}
              </span>
              <span className="col-span-3 flex justify-center text-center">
                {typeof item.premium === 'boolean' ? (
                  item.premium ? (
                    <Check className="h-4 w-4 text-brand" />
                  ) : (
                    <X className="h-4 w-4 text-gray-300" />
                  )
                ) : (
                  <span className="text-[10px] text-brand font-black">{item.premium}</span>
                )}
              </span>
            </div>
          ))}

        </div>
      </div>

      {/* What you get with Premium */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm">
        <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-4">What you get with Premium</h3>
        <div className="space-y-4 text-xs font-bold text-gray-700">
          {[
            { title: 'Stand out in your network', desc: 'Premium profile branding and highlights.' },
            { title: 'Get more visibility & matches', desc: 'Priority rankings in requirements & listings.' },
            { title: 'Connect & communicate without limits', desc: 'Message anyone in the platform directly.' },
            { title: 'Grow your business faster', desc: 'Exclusive access to VIP networking events.' }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3">
              <div className="h-7 w-7 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 text-brand">
                <Star className="h-3.5 w-3.5 fill-red-100 text-brand" />
              </div>
              <div>
                <h4 className="font-black text-gray-900 leading-snug">{item.title}</h4>
                <p className="text-[10px] text-gray-450 font-semibold block mt-0.5 leading-snug">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Quote */}
      <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
        <span className="text-brand font-black text-3xl leading-none">“</span>
        <p className="text-xs font-semibold leading-relaxed italic text-gray-600">
          "{testimonials[activeTestimonial].text}"
        </p>

        <div className="flex justify-between items-center pt-2">
          <div className="flex gap-2.5 items-center">
            <div className="h-8.5 w-8.5 rounded-full bg-brand/10 border border-brand/20 text-brand flex items-center justify-center font-bold text-[10px]">
              {testimonials[activeTestimonial].avatar}
            </div>
            <div>
              <h4 className="text-xs font-black text-gray-800 leading-snug">{testimonials[activeTestimonial].name}</h4>
              <span className="text-[9.5px] text-gray-400 font-semibold block leading-none">{testimonials[activeTestimonial].role}</span>
            </div>
          </div>

          {/* Testimonial slider indicators */}
          <div className="flex gap-1">
            {testimonials.map((_, i) => (
              <button 
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`h-1.5 w-1.5 rounded-full transition-all cursor-pointer border-0 ${
                  activeTestimonial === i ? 'bg-brand w-3.5' : 'bg-gray-250'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Have Questions? Chat Widget */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4.5 shadow-sm text-center">
        <h3 className="text-sm font-black text-gray-900 mb-2">Have questions?</h3>
        <p className="text-[11px] text-gray-450 font-semibold leading-relaxed mb-4">Visit our Help Center or chat with our support team.</p>
        
        <div className="grid grid-cols-2 gap-2">
          <button className="h-8.5 rounded-lg border border-gray-200 hover:border-gray-300 text-gray-700 text-[10.5px] font-bold transition-all cursor-pointer bg-white">
            Visit Help Center
          </button>
          <button className="h-8.5 rounded-lg border border-brand text-brand hover:bg-brand/5 text-[10.5px] font-bold transition-all cursor-pointer bg-white">
            Chat with Support
          </button>
        </div>
      </div>

    </div>
  );

  return (
    <AppLayout rightSidebar={<PremiumRightSidebar />}>
      <div className="space-y-6">
        
        {/* Title area */}
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-black text-gray-900 leading-none">Upgrade to Premium</h1>
          <p className="text-sm text-gray-500 font-medium mt-1.5">
            Choose the perfect plan to unlock exclusive features and grow your network faster.
          </p>
        </div>

        {/* Toggle billing switch monthly vs yearly */}
        <div className="flex justify-center md:justify-start items-center">
          <div className="bg-gray-100 border border-gray-200 rounded-full p-1 flex items-center">
            <button 
              onClick={() => setIsYearly(false)}
              className={`h-9 px-6 rounded-full text-xs font-black transition-all cursor-pointer border-0 ${
                !isYearly ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setIsYearly(true)}
              className={`h-9 px-6 rounded-full text-xs font-black transition-all cursor-pointer border-0 ${
                isYearly ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-400 hover:text-gray-900'
              }`}
            >
              Yearly <span className="text-brand text-[9.5px] font-bold ml-1 uppercase">Save 20%</span>
            </button>
          </div>
        </div>

        {/* Three pricing plan cards grid row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5.5 items-stretch">
          
          {/* Plan 1: Basic */}
          <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5.5 shadow-sm flex flex-col justify-between relative overflow-hidden transition-all">
            <div className="space-y-5">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-xl bg-purple-50 border border-purple-100 text-purple-650 flex items-center justify-center">
                  <Send className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900 leading-none">Basic</h3>
                  <span className="text-[10px] text-gray-400 font-semibold block mt-0.5 leading-none">For getting started</span>
                </div>
                <div className="pt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900 leading-none">₹{basicPrice}</span>
                  <span className="text-[11px] text-gray-400 font-bold uppercase">/month</span>
                </div>
              </div>

              {/* Checklist */}
              <ul className="space-y-2.5 text-xs border-t border-gray-100 pt-5">
                {[
                  'Unlimited Connections',
                  'Message upto 20 people/month',
                  'View basic profile insights',
                  'Access to meetings (10-20-30)',
                  '1 Featured Requirement',
                  'Standard Support'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start font-semibold text-gray-700">
                    <Check className="h-4.5 w-4.5 text-purple-600 flex-shrink-0" />
                    <span className="leading-none">{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            <div className="pt-8">
              <button disabled className="w-full h-10 rounded-lg bg-gray-100 text-gray-500 font-black text-xs cursor-default border-0">
                Current Plan
              </button>
            </div>
          </div>

          {/* Plan 2: Premium (Most Popular) */}
          <div className="bg-white border-2 border-brand rounded-2xl p-5.5 shadow-md flex flex-col justify-between relative overflow-hidden transition-all transform md:-translate-y-2 scale-102">
            
            {/* Tag block */}
            <div className="absolute top-0 right-0 left-0 bg-brand text-white text-center font-black py-1.5 uppercase text-[9.5px] tracking-widest">
              Most Popular
            </div>

            <div className="space-y-5 pt-4">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-xl bg-red-50 border border-red-100 text-brand flex items-center justify-center">
                  <Crown className="h-5 w-5 fill-red-100 text-brand" />
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900 leading-none flex items-center gap-1.5">
                    <span>Premium</span>
                  </h3>
                  <span className="text-[10px] text-gray-400 font-semibold block mt-0.5 leading-none">For growing professionals</span>
                </div>
                <div className="pt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900 leading-none">₹{premiumPrice}</span>
                  <span className="text-[11px] text-gray-400 font-bold uppercase">/month</span>
                </div>
              </div>

              {/* Checklist */}
              <ul className="space-y-2.5 text-xs border-t border-gray-100 pt-5">
                {[
                  'Unlimited Connections',
                  'Unlimited Messaging',
                  'Advanced Profile Insights',
                  'Access to meetings (10-20-30)',
                  '5 Featured Requirements',
                  'Company Showcase',
                  'Save unlimited items',
                  'Priority Support'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start font-semibold text-gray-700">
                    <Check className="h-4.5 w-4.5 text-brand flex-shrink-0" />
                    <span className="leading-none">{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            <div className="pt-8">
              <button className="w-full h-10 rounded-lg bg-brand hover:bg-brand-hover text-white font-black text-xs transition-all shadow-md active:scale-98 cursor-pointer border-0">
                Upgrade to Premium
              </button>
            </div>
          </div>

          {/* Plan 3: Business */}
          <div className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-5.5 shadow-sm flex flex-col justify-between relative overflow-hidden transition-all">
            <div className="space-y-5">
              
              {/* Header */}
              <div className="space-y-2">
                <div className="h-10 w-10 rounded-xl bg-green-50 border border-green-100 text-green-700 flex items-center justify-center">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-gray-900 leading-none">Business</h3>
                  <span className="text-[10px] text-gray-400 font-semibold block mt-0.5 leading-none">For teams and businesses</span>
                </div>
                <div className="pt-2 flex items-baseline gap-1">
                  <span className="text-2xl font-black text-gray-900 leading-none">₹{businessPrice}</span>
                  <span className="text-[11px] text-gray-400 font-bold uppercase">/month</span>
                </div>
              </div>

              {/* Checklist */}
              <ul className="space-y-2.5 text-xs border-t border-gray-100 pt-5">
                {[
                  'All Premium Features',
                  'Team Collaboration',
                  'Unlimited Featured Requirements',
                  'Company Verification Badge',
                  'Analytics & Export',
                  'Dedicated Account Manager',
                  'API Access',
                  'Priority Support'
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start font-semibold text-gray-700">
                    <Check className="h-4.5 w-4.5 text-green-600 flex-shrink-0" />
                    <span className="leading-none">{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            <div className="pt-8">
              <button className="w-full h-10 rounded-lg border border-green-500 text-green-600 hover:bg-green-50 font-black text-xs transition-all cursor-pointer bg-white">
                Upgrade to Business
              </button>
            </div>
          </div>

        </div>

        {/* Secure payments & money back bars row */}
        <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          {[
            { 
              title: 'Secure Payments', 
              desc: '100% secure and encrypted transactions', 
              icon: Lock,
              color: 'text-purple-650 bg-purple-50 border-purple-100'
            },
            { 
              title: 'Cancel Anytime', 
              desc: 'No lock-in. Cancel or change your plan anytime', 
              icon: RefreshCw,
              color: 'text-blue-500 bg-blue-50 border-blue-100 md:pl-6'
            },
            { 
              title: '7-Day Money Back', 
              desc: 'Not satisfied? Get a full refund within 7 days', 
              icon: ShieldCheck,
              color: 'text-green-700 bg-green-50 border-green-100 md:pl-6'
            }
          ].map((item, idx) => (
            <div key={idx} className={`flex items-start gap-4 ${idx > 0 ? 'pt-4 md:pt-0' : ''}`}>
              <div className={`h-9 w-9 rounded-lg border flex items-center justify-center flex-shrink-0 ${item.color.split(' ').slice(0, 3).join(' ')}`}>
                <item.icon className="h-4.5 w-4.5" />
              </div>
              <div className={item.color.includes('md:pl-6') ? 'md:pl-2' : ''}>
                <h4 className="text-xs font-black text-gray-900 leading-tight">{item.title}</h4>
                <p className="text-[10.5px] text-gray-500 font-semibold leading-normal mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trusted Partners / Logos lists */}
        <div className="pt-2 text-center space-y-4">
          <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest">
            Trusted by 10,000+ professionals and businesses
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-xs font-black text-gray-300">
            {['DLF', 'Godrej', 'TATA', 'LARSEN & TOUBRO', 'Reliance', 'Mahindra', 'SAP'].map((logo, idx) => (
              <span key={idx} className="hover:text-gray-400 transition-colors cursor-default tracking-wider">
                {logo}
              </span>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
