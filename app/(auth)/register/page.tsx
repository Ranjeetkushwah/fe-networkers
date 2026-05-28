'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { Mail, Lock, Building, MapPin, Sparkles, Star, Shield, ArrowRight } from 'lucide-react';

const INDUSTRIES = [
  { value: 'BUILDER', label: 'Builder / Property Developer' },
  { value: 'CONTRACTOR', label: 'General B2B Contractor' },
  { value: 'ENGINEER', label: 'Structural / Civil Engineer' },
  { value: 'ARCHITECT', label: 'Commercial Architect' },
  { value: 'FREELANCER', label: 'Independent Consultant' },
  { value: 'FOUNDER', label: 'Startup Founder' },
  { value: 'INVESTOR', label: 'B2B Angel / Capital Investor' },
  { value: 'AGENCY', label: 'Corporate Services Agency' },
  { value: 'OTHER', label: 'Other B2B Industry' },
];

export default function RegisterPage() {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [industryType, setIndustryType] = useState('BUILDER');
  const [city, setCity] = useState('');
  const [skillsText, setSkillsText] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Parse comma separated skills portfolio
    const skillsPortfolio = skillsText
      ? skillsText.split(',').map(s => s.trim()).filter(Boolean)
      : [];

    try {
      await register({
        email,
        password,
        businessName,
        industryType,
        city,
        skillsPortfolio,
        role: 'USER'
      });
      // Redirect upon automatic login inside context
      window.location.href = '/';
    } catch (err: any) {
      setError(err.message || 'Registration failed. Email might already exist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0d] text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#c51d24]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#c51d24]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c51d24] text-white font-extrabold text-2xl shadow-lg">
            N
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-white">
          Register B2B Account
        </h2>
        <p className="mt-2 text-center text-xs text-gray-400 font-semibold tracking-wide uppercase">
          Build a Verified Profile, Gain Referrals, and Meet Face-to-Face
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-[#12161a]/85 backdrop-blur-md py-8 px-4 shadow-2xl rounded-2xl sm:px-10 border border-gray-800/80">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-950/50 border border-red-800 text-red-400 p-3 rounded-lg text-xs font-bold leading-normal">
                ⚠️ {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="businessName" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Corporate / Entity Name
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Building className="h-4 w-4 text-gray-500" />
                  </div>
                  <input
                    id="businessName"
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. BuildWell Developers"
                    className="block w-full pl-9 pr-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="city" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                  Operational City
                </label>
                <div className="mt-2 relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-4 w-4 text-gray-500" />
                  </div>
                  <input
                    id="city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Mumbai"
                    className="block w-full pl-9 pr-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="industry" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Industry Classification Tag
              </label>
              <div className="mt-2">
                <select
                  id="industry"
                  value={industryType}
                  onChange={(e) => setIndustryType(e.target.value)}
                  className="block w-full px-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] cursor-pointer transition-all"
                >
                  {INDUSTRIES.map(ind => (
                    <option key={ind.value} value={ind.value} className="bg-[#12161a] text-white">
                      {ind.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Corporate Email Address
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="info@yourcompany.com"
                  className="block w-full pl-9 pr-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Establish Password
              </label>
              <div className="mt-2 relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-gray-500" />
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="block w-full pl-9 pr-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                />
              </div>
            </div>

            <div>
              <label htmlFor="skills" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Skills Portfolio (Comma Separated)
              </label>
              <div className="mt-2">
                <input
                  id="skills"
                  type="text"
                  value={skillsText}
                  onChange={(e) => setSkillsText(e.target.value)}
                  placeholder="e.g. Commercial Construction, High-rise architecture, MEP installation"
                  className="block w-full px-3 py-2.5 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl border border-transparent bg-[#c51d24] text-xs font-bold text-white shadow-md hover:bg-[#a5151c] transition-all cursor-pointer disabled:opacity-50 active:scale-98"
              >
                {loading ? (
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>Register Business & Login</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-5 border-t border-gray-800/80 pt-5 text-center text-xs">
            <span className="text-gray-400 font-semibold">Already have a B2B Account?</span>{' '}
            <Link href="/login" className="text-[#c51d24] font-bold hover:underline">
              Log In Here
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
