import React, { useState } from 'react';
import {
  Users,
  UserPlus,
  Download,
  Search,
  Mail,
  Calendar,
  Award,
  ChevronRight,
  Filter,
  PlusCircle,
  Edit2,
  Trash2,
  Eye,
} from 'lucide-react';
import { TeamMember, MemberType, MemberStatus } from '../../types/team';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { exportTeamToCsv } from '../../lib/teamService';

export interface TeamDirectoryProps {
  members: TeamMember[];
  onAddClick: () => void;
  onViewMember: (member: TeamMember) => void;
  onEditMember: (member: TeamMember) => void;
  onDeleteMember: (id: string) => void;
  onIssueCertificateForMember: (member: TeamMember) => void;
}

export const TeamDirectory: React.FC<TeamDirectoryProps> = ({
  members,
  onAddClick,
  onViewMember,
  onEditMember,
  onDeleteMember,
  onIssueCertificateForMember,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'All' | MemberType>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | MemberStatus>('All');
  const [deptFilter, setDeptFilter] = useState<string>('All');

  // Compute metrics
  const totalCount = members.length;
  const internCount = members.filter((m) => m.type === 'Intern').length;
  const activeCount = members.filter((m) => m.status === 'Active').length;
  const certifiedCount = members.filter((m) => (m.certificatesCount || 0) > 0).length;

  // Extract unique departments
  const departments = Array.from(
    new Set(members.map((m) => m.department).filter(Boolean))
  ).sort();

  // Filter members
  const filtered = members.filter((m) => {
    const matchesSearch =
      m.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      m.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (m.department && m.department.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (m.phone && m.phone.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = typeFilter === 'All' || m.type === typeFilter;
    const matchesStatus = statusFilter === 'All' || m.status === statusFilter;
    const matchesDept = deptFilter === 'All' || m.department === deptFilter;

    return matchesSearch && matchesType && matchesStatus && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 bg-white border border-line rounded-[14px] shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-[12px] bg-gradient-to-br from-navy-900 to-navy-950 text-white grid place-items-center shadow-xs flex-shrink-0">
              <Users size={20} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-xs text-muted font-bold">Total Roster</p>
              <p className="font-heading font-extrabold text-2xl text-ink leading-tight">
                {totalCount}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-white border border-line rounded-[14px] shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-[12px] bg-gradient-to-br from-royal-500 to-royal-600 text-white grid place-items-center shadow-xs flex-shrink-0">
              <Award size={20} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-xs text-muted font-bold">Active Interns</p>
              <p className="font-heading font-extrabold text-2xl text-royal-600 leading-tight">
                {members.filter((m) => m.type === 'Intern' && m.status === 'Active').length}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-white border border-line rounded-[14px] shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-[12px] bg-gradient-to-br from-emerald-500 to-emerald-600 text-white grid place-items-center shadow-xs flex-shrink-0">
              <Users size={20} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-xs text-muted font-bold">Currently Active</p>
              <p className="font-heading font-extrabold text-2xl text-emerald-600 leading-tight">
                {activeCount}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-5 bg-white border border-line rounded-[14px] shadow-card hover:shadow-card-hover transition-all">
          <div className="flex items-center gap-3.5">
            <span className="w-11 h-11 rounded-[12px] bg-gradient-to-br from-amber-500 to-amber-600 text-white grid place-items-center shadow-xs flex-shrink-0">
              <Award size={20} strokeWidth={2.2} />
            </span>
            <div>
              <p className="text-xs text-muted font-bold">Certified Members</p>
              <p className="font-heading font-extrabold text-2xl text-ink leading-tight">
                {certifiedCount}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Action Header & Search Filter */}
      <div className="bg-white border border-line rounded-[14px] p-4 sm:p-5 shadow-card space-y-3.5">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search by name, role, email, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm border border-line rounded-[10px] focus:outline-none focus:ring-2 focus:ring-royal-500/40 focus:border-royal-400"
            />
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportTeamToCsv(filtered)}
              title="Export roster to CSV"
            >
              <Download size={14} /> Export CSV
            </Button>
            <Button variant="primary" size="sm" onClick={onAddClick}>
              <UserPlus size={14} /> Add Member
            </Button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 flex-wrap pt-2.5 border-t border-line text-xs">
          <span className="text-muted font-bold flex items-center gap-1 mr-1">
            <Filter size={12} /> Filters:
          </span>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'All' | MemberType)}
            className="px-3 py-1.5 border border-line rounded-full text-xs font-semibold bg-soft text-ink focus:outline-none focus:ring-2 focus:ring-royal-500/40"
          >
            <option value="All">All Categories ({totalCount})</option>
            <option value="Intern">Interns ({internCount})</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contractor">Contractors</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'All' | MemberStatus)}
            className="px-3 py-1.5 border border-line rounded-full text-xs font-semibold bg-soft text-ink focus:outline-none focus:ring-2 focus:ring-royal-500/40"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active ({activeCount})</option>
            <option value="Completed">Completed / Alumni</option>
            <option value="Upcoming">Upcoming</option>
          </select>

          {/* Department Filter */}
          {departments.length > 0 && (
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="px-3 py-1.5 border border-line rounded-full text-xs font-semibold bg-soft text-ink focus:outline-none focus:ring-2 focus:ring-royal-500/40"
            >
              <option value="All">All Departments</option>
              {departments.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          )}

          {(searchTerm || typeFilter !== 'All' || statusFilter !== 'All' || deptFilter !== 'All') && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setTypeFilter('All');
                setStatusFilter('All');
                setDeptFilter('All');
              }}
              className="text-xs text-royal-600 hover:underline font-bold ml-auto cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Directory Table / Cards */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-line rounded-[12px] p-12 text-center shadow-card max-w-md mx-auto">
          <Users size={36} className="mx-auto text-line mb-3" />
          <h3 className="font-heading font-extrabold text-base text-ink">
            No employees or interns found
          </h3>
          <p className="text-xs text-muted mt-1 mb-4">
            {searchTerm || typeFilter !== 'All' || statusFilter !== 'All'
              ? 'Try adjusting your search query or filter selections.'
              : 'Add your first employee or intern to begin tracking your team and issuing certificates.'}
          </p>
          <Button variant="primary" size="sm" onClick={onAddClick}>
            <UserPlus size={14} /> Add First Member
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Table (>= 768px) */}
          <div className="hidden md:block bg-white border border-line rounded-[12px] overflow-hidden shadow-card">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FAFBFD] border-b border-line text-xs font-heading font-extrabold text-ink">
                  <th className="py-3.5 px-5">Member</th>
                  <th className="py-3.5 px-5">Role & Department</th>
                  <th className="py-3.5 px-5">Category</th>
                  <th className="py-3.5 px-5">Tenure</th>
                  <th className="py-3.5 px-5">Certificates</th>
                  <th className="py-3.5 px-5">Status</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-xs">
                {filtered.map((member) => {
                  const initials = member.full_name
                    .split(' ')
                    .filter(Boolean)
                    .slice(0, 2)
                    .map((w) => w[0].toUpperCase())
                    .join('');

                  return (
                    <tr
                      key={member.id}
                      className="hover:bg-soft/40 transition-colors cursor-pointer"
                      onClick={() => onViewMember(member)}
                    >
                      {/* Name & Contact */}
                      <td className="py-3.5 px-5">
                        <div className="flex items-center gap-3">
                          <span className="w-9 h-9 rounded-full bg-brand text-white font-heading font-extrabold text-xs grid place-items-center flex-shrink-0">
                            {initials || 'U'}
                          </span>
                          <div>
                            <span className="font-heading font-extrabold text-ink block leading-tight hover:text-accent">
                              {member.full_name}
                            </span>
                            <span className="text-[11px] text-muted flex items-center gap-1 mt-0.5">
                              <Mail size={11} /> {member.email}
                            </span>
                            {member.phone && (
                              <span className="text-[10px] text-muted block mt-0.5">
                                {member.phone}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Role & Dept */}
                      <td className="py-3.5 px-5">
                        <span className="font-bold text-ink block">{member.role}</span>
                        <span className="text-[11px] text-muted font-medium block">
                          {member.department}
                        </span>
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border ${
                            member.type === 'Intern'
                              ? 'bg-blue-50 text-accent border-blue-200'
                              : member.type === 'Full-time'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}
                        >
                          {member.type}
                        </span>
                      </td>

                      {/* Tenure */}
                      <td className="py-3.5 px-5 text-muted">
                        <div className="flex items-center gap-1 text-[11px]">
                          <Calendar size={12} className="text-muted flex-shrink-0" />
                          <span>
                            {member.start_date
                              ? new Date(member.start_date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : '—'}{' '}
                            to{' '}
                            {member.end_date
                              ? new Date(member.end_date).toLocaleDateString('en-US', {
                                  month: 'short',
                                  year: 'numeric',
                                })
                              : member.status === 'Active'
                              ? 'Present'
                              : '—'}
                          </span>
                        </div>
                      </td>

                      {/* Certificates */}
                      <td className="py-3.5 px-5">
                        {(member.certificatesCount || 0) > 0 ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-accent bg-accent-pale px-2 py-0.5 rounded border border-accent/20">
                            <Award size={12} /> {member.certificatesCount} Issued
                          </span>
                        ) : (
                          <span className="text-[11px] text-muted font-medium">None</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-5">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                            member.status === 'Active'
                              ? 'bg-green-50 text-green-700 border-green-200'
                              : 'bg-slate-100 text-slate-700 border-slate-200'
                          }`}
                        >
                          {member.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td
                        className="py-3.5 px-5 text-right space-x-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          variant="quiet"
                          size="sm"
                          onClick={() => onViewMember(member)}
                          title="View complete profile"
                        >
                          <Eye size={13} /> View
                        </Button>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => onIssueCertificateForMember(member)}
                          title="Issue certificate for this person"
                        >
                          <PlusCircle size={13} /> Issue Cert
                        </Button>
                        <Button
                          variant="quiet"
                          size="sm"
                          onClick={() => onEditMember(member)}
                          title="Edit details"
                        >
                          <Edit2 size={13} />
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List (< 768px) */}
          <div className="md:hidden space-y-3">
            {filtered.map((member) => {
              const initials = member.full_name
                .split(' ')
                .filter(Boolean)
                .slice(0, 2)
                .map((w) => w[0].toUpperCase())
                .join('');

              return (
                <Card
                  key={member.id}
                  className="p-4 bg-white border border-line rounded-[12px] shadow-sm space-y-3"
                  onClick={() => onViewMember(member)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-full bg-brand text-white font-heading font-extrabold text-xs grid place-items-center flex-shrink-0">
                        {initials || 'U'}
                      </span>
                      <div>
                        <h4 className="font-heading font-extrabold text-sm text-ink leading-tight">
                          {member.full_name}
                        </h4>
                        <span className="text-xs text-muted block mt-0.5">{member.role}</span>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        member.type === 'Intern'
                          ? 'bg-blue-50 text-accent border-blue-200'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {member.type}
                    </span>
                  </div>

                  <div className="text-xs space-y-1 text-muted border-t border-b border-line py-2">
                    <p className="flex items-center gap-1.5 truncate">
                      <Mail size={12} className="flex-shrink-0" /> {member.email}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Calendar size={12} className="flex-shrink-0" />
                      {member.department} • {member.status}
                    </p>
                    {(member.certificatesCount || 0) > 0 && (
                      <p className="text-accent font-bold flex items-center gap-1 pt-0.5">
                        <Award size={12} /> {member.certificatesCount} Certificate(s) Issued
                      </p>
                    )}
                  </div>

                  <div
                    className="flex items-center justify-between gap-2 pt-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Button
                      variant="quiet"
                      size="sm"
                      onClick={() => onViewMember(member)}
                      className="text-xs"
                    >
                      View Profile
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onIssueCertificateForMember(member)}
                      className="text-xs"
                    >
                      <PlusCircle size={13} /> Issue Cert
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

