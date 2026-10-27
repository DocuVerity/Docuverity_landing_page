import Link from 'next/link';
import { Award, ShieldCheck, ArrowRight, CheckCircle2, QrCode } from 'lucide-react';
import { siteConfig } from '@/config/site';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col justify-between selection:bg-gold-500 selection:text-navy-950">
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gold-500 text-navy-950 flex items-center justify-center font-playfair font-black shadow-md">
              D
            </div>
            <span className="font-playfair text-lg font-bold tracking-tight">
              {siteConfig.organizationName}
            </span>
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-white text-navy-950 hover:bg-gold-400 transition-colors shadow-sm"
          >
            <span>Sign In</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center relative">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-wider mb-6">
          <ShieldCheck className="w-4 h-4 text-gold-400" />
          Tamper-Proof Credential Verification
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold font-playfair tracking-tight text-white leading-tight">
          Official Digital Certificates with Instant QR Verification
        </h1>

        <p className="mt-6 text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {siteConfig.tagline}. Issue, manage, download, and instantly verify credentials using our cryptographic verification registry.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/login"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold bg-gold-500 text-navy-950 hover:bg-gold-400 transition-all shadow-lg active:scale-[0.98]"
          >
            <span>Access Portal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Feature Highlights */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center mb-4">
              <QrCode className="w-5 h-5" />
            </div>
            <h3 className="font-playfair text-lg font-bold mb-2">Instant QR Verification</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every certificate carries a cryptographic QR code that anyone can scan with their phone to instantly confirm validity.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-playfair text-lg font-bold mb-2">A4 Landscape PDF</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pixel-perfect client-side rendering with high-resolution canvas output ready for professional printing and sharing.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-800/60 border border-slate-700/60 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-xl bg-gold-500/20 text-gold-400 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-playfair text-lg font-bold mb-2">Granular Role Access</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Administrators create members and manage revocations. Members access and download only their own authenticated credentials.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {siteConfig.organizationName}. All rights reserved.
      </footer>
    </main>
  );
}
