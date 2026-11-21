import React, { useState } from 'react';
import {
  ShieldCheck,
  UploadCloud,
  MailCheck,
  Stamp,
  History,
  BarChart3,
  Users2,
  FileCheck2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export const AdminControlsOverview: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'recommendations' | 'active'>('recommendations');

  const recommendations = [
    {
      id: 'bulk-issuance',
      title: 'Bulk Certificate Issuance via CSV / Excel',
      badge: 'Batch Management',
      badgeColor: 'bg-blue-50 text-accent border-blue-200',
      icon: UploadCloud,
      summary:
        'Issue dozens of internship completion certificates in seconds instead of creating them one-by-one.',
      details: [
        'Upload an Excel or CSV file containing intern names, email addresses, roles, and dates.',
        'Preview validation table to catch errors before generating credentials.',
        'Issues all certificates, generates tamper-proof verification IDs, and downloads a ZIP archive of all PDFs.',
      ],
      impact: 'Reduces admin time from 30 minutes to 15 seconds per batch of interns.',
    },
    {
      id: 'auto-email',
      title: 'Automated Certificate Email Delivery',
      badge: 'Communication',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      icon: MailCheck,
      summary:
        'Automatically email the official PDF certificate and verification link directly to the intern upon issuance.',
      details: [
        'Integrate transactional email via Resend, SendGrid, or Supabase Auth SMTP.',
        'Customizable email subject and congratulatory message from the Director.',
        'Includes 1-click "Add to LinkedIn Profile" button and attachment of the generated PDF.',
      ],
      impact: 'Eliminates manual emailing and follow-ups with interns.',
    },
    {
      id: 'custom-stamp',
      title: 'Official Stamp & Digital Seal Customizer',
      badge: 'Branding & Design',
      badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
      icon: Stamp,
      summary:
        'Upload your organization’s rubber stamp, gold embossed seal PNG, or digital signature.',
      details: [
        'Admin setting to upload a transparent PNG of the official company seal or stamp.',
        'Option to upload digital signature image or use cryptographic signature line.',
        'Toggle certificate color themes (DocuVerity Blue, Classic Gold, Emerald Honor).',
      ],
      impact: 'Gives certificates an authoritative, university-grade aesthetic.',
    },
    {
      id: 'audit-log',
      title: 'Tamper-Proof Admin Audit Logs',
      badge: 'Compliance & Security',
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
      icon: History,
      summary:
        'Immutable activity log recording who issued, modified, or revoked each certificate.',
      details: [
        'Tracks the exact timestamp, admin email, IP address, and previous state for all actions.',
        'Searchable log table in the admin console with filter by admin or action type.',
        'Complies with ISO and institutional audit requirements.',
      ],
      impact: 'Full transparency and accountability for team managers.',
    },
    {
      id: 'scan-analytics',
      title: 'Verification Scan & Recruiter Analytics',
      badge: 'Insights',
      badgeColor: 'bg-sky-50 text-sky-700 border-sky-200',
      icon: BarChart3,
      summary:
        'Discover when and where external employers and recruiters are verifying your interns.',
      details: [
        'Records verification page views and QR code scans.',
        'Displays referrer source (e.g. LinkedIn, Resume, Direct QR Scan).',
        'Top verified certificates leaderboard and country breakdown.',
      ],
      impact: 'Demonstrates real-world career impact and employer engagement.',
    },
    {
      id: 'rbac',
      title: 'Granular Multi-Admin Roles (RBAC)',
      badge: 'Access Control',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      icon: Users2,
      summary:
        'Distribute administrative duties safely across HR, Mentors, and Executive Directors.',
      details: [
        'Program Coordinator: Can add interns, maintain directory, and draft certificates.',
        'Authorized Signatory: Has permission to sign and publish certificates.',
        'Super Admin: Full access including system settings, revocation, and billing.',
      ],
      impact: 'Prevents unauthorized certificate issuance while delegating HR tasks.',
    },
    {
      id: 'performance-addendum',
      title: 'Internship Performance Scorecard / Addendum',
      badge: 'Academics & HR',
      badgeColor: 'bg-rose-50 text-rose-700 border-rose-200',
      icon: FileCheck2,
      summary:
        'Optionally attach a detailed performance evaluation or project summary as page 2.',
      details: [
        'Record mentor feedback, key projects completed, and technical skills mastered.',
        'Generate a 2-page document: Page 1 is the Certificate of Completion, Page 2 is the Performance Transcript.',
        'Universities and recruiters love this for credit transfer and hiring validation.',
      ],
      impact: 'Transforms a basic certificate into a comprehensive credential portfolio.',
    },
  ];

  const activeControls = [
    {
      title: 'Authorized Signatory Customization',
      status: 'Active',
      description:
        'Admins can specify custom issuer names, official titles (e.g. Director, Lead Mentor), and contact emails on every certificate without hardcoded names.',
    },
    {
      title: 'Instant Certificate Revocation & Reinstatement',
      status: 'Active',
      description:
        'One-click toggle in the admin console instantly marks a certificate as revoked or restored. Public verification warns visitors immediately.',
    },
    {
      title: 'Team & Interns Roster Management',
      status: 'Active',
      description:
        'Full directory of employees and interns tracking contact information, department, start/end dates, work mode, and notes with 1-click CSV export.',
    },
    {
      title: '1-Click Direct Certificate Issuance from Roster',
      status: 'Active',
      description:
        'Clicking "Issue Certificate" for any intern pre-fills their details, dates, and role directly into the issuance modal.',
    },
    {
      title: 'Autonomous Public Verification (RPC)',
      status: 'Active',
      description:
        'Public verification endpoint allows instant QR scan lookups without exposing sensitive database keys or personal user IDs.',
    },
    {
      title: 'Automated Member Account Creation',
      status: 'Active',
      description:
        'Automatically provisions login accounts with temporary passwords for interns so they can log into their private member portal to download their certificates.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Intro Header */}
      <div className="bg-white border border-line rounded-[14px] p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-[8px] bg-brand text-white grid place-items-center">
              <ShieldCheck size={18} />
            </span>
            <h2 className="font-heading font-extrabold text-xl text-ink">
              Admin Controls & System Architecture
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl">
            Manage operational security, credential integrity, and explore suggested enterprise
            controls tailored for managing interns and employees.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-line/80 p-1 bg-soft/90 text-xs font-bold shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab('recommendations')}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'recommendations'
                ? 'bg-white text-ink shadow-[0_1px_3px_rgba(10,31,68,0.1),inset_0_1px_0_#ffffff] font-extrabold'
                : 'text-muted hover:text-ink hover:bg-white/50'
            }`}
          >
            <Sparkles size={14} className="text-royal-500" /> Recommended Controls (
            {recommendations.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('active')}
            className={`px-3.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'active'
                ? 'bg-white text-emerald-700 shadow-[0_1px_3px_rgba(10,31,68,0.1),inset_0_1px_0_#ffffff] font-extrabold'
                : 'text-muted hover:text-ink hover:bg-white/50'
            }`}
          >
            <CheckCircle2 size={14} className="text-emerald-600" /> Active Controls ({activeControls.length})
          </button>
        </div>
      </div>

      {activeTab === 'recommendations' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.id}
                className="p-5 bg-white border border-line rounded-[14px] shadow-sm hover:border-brand-mid transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-10 h-10 rounded-[10px] bg-accent-pale text-accent grid place-items-center">
                      <Icon size={20} />
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-extrabold text-base text-ink mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed mb-3">{item.summary}</p>

                  <ul className="text-xs space-y-1.5 text-ink/80 mb-4 bg-soft/50 p-3 rounded-[8px] border border-line">
                    {item.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-accent font-bold">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-line text-[11px] text-muted flex items-center justify-between">
                  <span className="font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {item.impact}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeControls.map((control, i) => (
            <Card
              key={i}
              className="p-5 bg-white border border-line rounded-[14px] shadow-sm flex items-start gap-4"
            >
              <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 grid place-items-center flex-shrink-0 mt-0.5">
                <CheckCircle2 size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-heading font-extrabold text-sm text-ink">{control.title}</h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full">
                    {control.status}
                  </span>
                </div>
                <p className="text-xs text-muted leading-relaxed">{control.description}</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

