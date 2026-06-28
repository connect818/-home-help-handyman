export type LeadStatus = 'new' | 'contacted' | 'booked' | 'completed' | 'paid';
export type Industry = 'Plumbing' | 'Electrical' | 'Painting' | 'Carpentry' | 'Gardening';
export type Source = 'Facebook' | 'Nextdoor' | 'Google Search' | 'Referral' | 'Recommendation';

export interface Lead {
  id: string;
  contact_name: string;
  phone: string;
  email: string;
  address: string;
  issue: string;
  industry: Industry;
  source: Source;
  status: LeadStatus;
  notes: string;
  created_at: string;
}
