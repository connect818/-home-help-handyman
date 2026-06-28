import { v4 as uuidv4 } from 'uuid';
import { Lead, LeadStatus } from './types';
import { generateLeadPool } from './seed';

const LEADS_KEY = 'hhh_leads';
const POOL_KEY = 'hhh_pool';
const USER_KEY = 'hhh_user';

export function initPool(): void {
  if (typeof window === 'undefined') return;
  const existing = localStorage.getItem(POOL_KEY);
  if (!existing) {
    const pool = generateLeadPool();
    localStorage.setItem(POOL_KEY, JSON.stringify(pool));
  }
}

export function getLeads(): Lead[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(LEADS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveLeads(leads: Lead[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LEADS_KEY, JSON.stringify(leads));
}

export function addLead(lead: Partial<Omit<Lead, 'id' | 'created_at'>>): Lead {
  const newLead: Lead = {
    id: uuidv4(),
    contact_name: lead.contact_name || '',
    phone: lead.phone || '',
    email: lead.email || '',
    address: lead.address || '',
    issue: lead.issue || '',
    industry: lead.industry || 'Plumbing' as Lead['industry'],
    source: lead.source || 'Referral' as Lead['source'],
    status: lead.status || 'new' as Lead['status'],
    notes: lead.notes || '',
    created_at: new Date().toISOString(),
  };
  const leads = getLeads();
  leads.unshift(newLead);
  saveLeads(leads);
  return newLead;
}

export function updateLead(id: string, updates: Partial<Lead>): Lead | null {
  const leads = getLeads();
  const idx = leads.findIndex(l => l.id === id);
  if (idx === -1) return null;
  leads[idx] = { ...leads[idx], ...updates };
  saveLeads(leads);
  return leads[idx];
}

export function deleteLead(id: string): boolean {
  const leads = getLeads();
  const filtered = leads.filter(l => l.id !== id);
  if (filtered.length === leads.length) return false;
  saveLeads(filtered);
  return true;
}

export function generateLeads(count: number = 20): number {
  const pool = getPool();
  if (pool.length === 0) return 0;

  const leads = getLeads();
  const existingEmails = new Set(leads.map(l => l.email));
  const available = pool.filter(l => !existingEmails.has(l.email));

  const toGenerate = available.slice(0, count);
  if (toGenerate.length === 0) return 0;

  const now = new Date().toISOString();
  const newLeads: Lead[] = toGenerate.map(l => ({
    ...l,
    id: uuidv4(),
    status: 'new' as LeadStatus,
    notes: '',
    created_at: now,
  }));

  leads.push(...newLeads);
  saveLeads(leads);
  return newLeads.length;
}

export function getPool(): Lead[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(POOL_KEY);
  return data ? JSON.parse(data) : [];
}

export function getUser(): { email: string } | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(USER_KEY);
  return data ? JSON.parse(data) : null;
}

export function setUser(email: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(USER_KEY, JSON.stringify({ email }));
}

export function getLeadById(id: string): Lead | null {
  const leads = getLeads();
  return leads.find(l => l.id === id) || null;
}
