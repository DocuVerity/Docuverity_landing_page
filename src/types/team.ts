export type MemberType = 'Intern' | 'Full-time' | 'Part-time' | 'Contractor';
export type MemberStatus = 'Active' | 'Completed' | 'Upcoming';

export interface TeamMember {
  id: string;
  full_name: string;
  email: string;
  phone?: string;
  role: string;
  department: string;
  type: MemberType;
  status: MemberStatus;
  start_date?: string;
  end_date?: string;
  location?: string;
  mentor?: string;
  notes?: string;
  stipend?: string;
  created_at?: string;
  // Computed / linked certificate details
  certificatesCount?: number;
  certificateIds?: string[];
  isAutoImported?: boolean;
}

