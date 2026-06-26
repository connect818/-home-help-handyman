export interface User {
  id: string;
  business_name: string;
  email: string;
  password_hash: string;
  phone: string;
  service_area: string;
  created_at: string;
}

export interface Lead {
  id: string;
  user_id: string;
  contact_name: string;
  phone: string;
  email: string;
  address: string;
  issue: string;
  industry: string;
  source: string;
  status: 'new' | 'contacted' | 'booked' | 'completed' | 'paid';
  notes: string;
  created_at: string;
}

export interface LeadPoolItem {
  id: string;
  contact_name: string;
  phone: string;
  email: string;
  industry: string;
  source: string;
  address: string;
  issue: string;
  created_at: string;
}
