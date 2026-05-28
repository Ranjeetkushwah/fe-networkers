'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { api } from '@/services/api';
import { safeStorage } from '@/utils/storage';
import { Mail, Lock, ShieldCheck, ArrowRight, Sparkles, Building2 } from 'lucide-react';

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isOtpMode, setIsOtpMode] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (isOtpMode) {
        if (!otpSent) {
          // Request OTP using live optimized Axios client
          await api.sendOtp({ email });
          setOtpSent(true);
        } else {
          // Verify OTP and Log In using live optimized Axios client
          const data = await api.verifyOtp({ email, code: otpCode });
          
          // Set in safe storage (with browser restriction fallback) and redirect
          if (data && data.accessToken) {
            safeStorage.setItem('token', data.accessToken);
            safeStorage.setItem('user', JSON.stringify(data.user || {}));
            window.location.href = '/';
          } else {
            throw new Error('Invalid verification response payload.');
          }
        }
      } else {
        // Standard Username + Password Login
        await login({ email, password });
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0d] text-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#c51d24]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#c51d24]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#c51d24] text-white font-extrabold text-2xl shadow-lg transform hover:scale-105 transition-transform">
            N
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-black tracking-tight text-white">
          Welcome to <span className="text-[#c51d24]">Networkers</span>
        </h2>
        <p className="mt-2 text-center text-xs text-gray-400 font-semibold tracking-wide uppercase">
          The Premium B2B Professional Connection Network
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-[#12161a]/85 backdrop-blur-md py-8 px-4 shadow-2xl rounded-2xl sm:px-10 border border-gray-800/80">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-950/50 border border-red-800 text-red-400 p-3 rounded-lg text-xs font-bold leading-normal">
                ⚠️ {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                Corporate Email Address
              </label>
              <div className="mt-2.5 relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Mail className="h-4.5 w-4.5 text-gray-500" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  disabled={otpSent}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="block w-full pl-10 pr-3.5 py-3 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                />
              </div>
            </div>

            {!isOtpMode ? (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="password" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    Secure Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setIsOtpMode(true)}
                    className="text-[11px] font-bold text-[#c51d24] hover:underline cursor-pointer bg-transparent border-0 p-0"
                  >
                    Use One-Time OTP Code?
                  </button>
                </div>
                <div className="mt-2.5 relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                    <Lock className="h-4.5 w-4.5 text-gray-500" />
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="block w-full pl-10 pr-3.5 py-3 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] transition-all"
                  />
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between">
                  <label htmlFor="otp" className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                    {otpSent ? 'Enter 6-Digit OTP' : 'Request OTP Verification'}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOtpMode(false);
                      setOtpSent(false);
                    }}
                    className="text-[11px] font-bold text-[#c51d24] hover:underline cursor-pointer bg-transparent border-0 p-0"
                  >
                    Use Standard Password?
                  </button>
                </div>
                
                {otpSent && (
                  <div className="mt-2.5 relative animate-fade-in">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                      <ShieldCheck className="h-4.5 w-4.5 text-gray-500" />
                    </div>
                    <input
                      id="otp"
                      name="otp"
                      type="text"
                      required
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="123456"
                      className="block w-full pl-10 pr-3.5 py-3 border border-gray-800 bg-[#0a0d0f] rounded-xl text-xs font-medium text-white placeholder-gray-600 focus:outline-none focus:ring-1 focus:ring-[#c51d24] focus:border-[#c51d24] tracking-widest text-center transition-all"
                    />
                    <p className="mt-2 text-[10px] text-gray-400 leading-normal">
                      ℹ️ OTP code generated successfully. Mock is always <strong className="text-white">123456</strong>.
                    </p>
                  </div>
                )}
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-xl border border-transparent bg-[#c51d24] text-xs font-bold text-white shadow-md hover:bg-[#a5151c] transition-all cursor-pointer disabled:opacity-50 active:scale-98"
              >
                {loading ? (
                  <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <span>{isOtpMode ? (otpSent ? 'Verify & Continue' : 'Send Verification OTP') : 'Log In Securely'}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-gray-800/80 pt-6">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 font-semibold">New to B2B Networkers?</span>
              <Link href="/register" className="text-[#c51d24] font-bold hover:underline">
                Create Business Profile →
              </Link>
            </div>
          </div>
        </div>

        {/* Brand highlights cards under the form */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-center text-[10px] text-gray-500 font-semibold uppercase">
          <div className="bg-[#12161a]/40 p-2.5 rounded-xl border border-gray-800/40 flex items-center justify-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-yellow-500" />
            <span>Premium Networking</span>
          </div>
          <div className="bg-[#12161a]/40 p-2.5 rounded-xl border border-gray-800/40 flex items-center justify-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 text-[#c51d24]" />
            <span>KYC Verified Listings</span>
          </div>
        </div>
      </div>
    </div>
  );
}
