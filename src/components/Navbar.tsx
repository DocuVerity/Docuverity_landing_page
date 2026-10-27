'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Award, Users, PlusCircle, LogOut, Shield } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { siteConfig } from '@/config/site';

interface NavbarProps {
  userEmail?: string;
  userName?: string;
  role?: 'admin' | 'member';
}

export default function Navbar({ userEmail, userName, role }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.push('/login');
      router.refresh();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  const isAdmin = role === 'admin';

  return (
    <nav className="bg-navy-900 text-white border-b border-navy-800 shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center gap-6">
            <Link
              href={isAdmin ? '/admin' : '/my-certificates'}
              className="flex items-center gap-2.5 font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center font-playfair font-black shadow-sm">
                D
              </div>
              <div>
                <span className="font-playfair text-lg text-white font-bold block leading-none">
                  {siteConfig.organizationName}
                </span>
                <span className="font-montserrat text-[9px] uppercase tracking-widest text-gold-400 block mt-0.5">
                  Certification
                </span>
              </div>
            </Link>

            {/* Admin Nav Links */}
            {isAdmin && (
              <div className="hidden md:flex items-center gap-1">
                <Link
                  href="/admin"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium tracking-wide uppercase transition-colors ${
                    pathname === '/admin'
                      ? 'bg-navy-800 text-gold-300 font-semibold'
                      : 'text-slate-300 hover:bg-navy-800/70 hover:text-white'
                  }`}
                >
                  <Award className="w-4 h-4" />
                  Certificates
                </Link>
                <Link
                  href="/admin/members"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium tracking-wide uppercase transition-colors ${
                    pathname === '/admin/members'
                      ? 'bg-navy-800 text-gold-300 font-semibold'
                      : 'text-slate-300 hover:bg-navy-800/70 hover:text-white'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  Members
                </Link>
                <Link
                  href="/admin/new"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium tracking-wide uppercase transition-colors ${
                    pathname === '/admin/new'
                      ? 'bg-gold-500 text-navy-950 font-bold shadow-sm'
                      : 'bg-gold-500/20 text-gold-300 hover:bg-gold-500/30'
                  }`}
                >
                  <PlusCircle className="w-4 h-4" />
                  Issue Certificate
                </Link>
              </div>
            )}

            {!isAdmin && (
              <div className="hidden md:flex items-center gap-2">
                <span className="text-xs font-medium text-gold-400/80 bg-navy-800/50 px-2.5 py-1 rounded">
                  Member Portal
                </span>
              </div>
            )}
          </div>

          {/* Right Side: User Profile & Logout */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-semibold text-white truncate max-w-[180px]">
                {userName || userEmail?.split('@')[0]}
              </div>
              <div className="flex items-center justify-end gap-1 text-[10px] text-slate-400">
                {isAdmin ? (
                  <span className="inline-flex items-center gap-0.5 text-gold-400 font-semibold uppercase tracking-wider">
                    <Shield className="w-3 h-3" /> Admin
                  </span>
                ) : (
                  <span className="text-slate-400 font-medium">Member</span>
                )}
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium text-slate-300 hover:text-white hover:bg-navy-800 transition-colors border border-navy-700"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Sub-bar for Admin */}
        {isAdmin && (
          <div className="flex md:hidden items-center justify-around py-2 border-t border-navy-800 text-xs">
            <Link
              href="/admin"
              className={`flex items-center gap-1 py-1 px-2 rounded ${
                pathname === '/admin' ? 'text-gold-300 font-bold' : 'text-slate-300'
              }`}
            >
              <Award className="w-3.5 h-3.5" /> Certificates
            </Link>
            <Link
              href="/admin/members"
              className={`flex items-center gap-1 py-1 px-2 rounded ${
                pathname === '/admin/members' ? 'text-gold-300 font-bold' : 'text-slate-300'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> Members
            </Link>
            <Link
              href="/admin/new"
              className={`flex items-center gap-1 py-1 px-2 rounded bg-gold-500 text-navy-950 font-bold`}
            >
              <PlusCircle className="w-3.5 h-3.5" /> Issue
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

