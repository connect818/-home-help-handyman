'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lead } from '@/lib/types';
import { addLead } from '@/lib/storage';

export default function AddLeadPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    contact_name: '',
    phone: '',
    email: '',
    address: '',
    issue: '',
    industry: 'Plumbing',
    source: 'Referral',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!form.contact_name || !form.phone || !form.email) {
      setError('Name, phone, and email are required');
      return;
    }

    setSubmitting(true);
    try {
      const lead = addLead({
        contact_name: form.contact_name,
        phone: form.phone,
        email: form.email,
        address: form.address,
        issue: form.issue,
        industry: form.industry as Lead['industry'],
        source: form.source as Lead['source'],
        notes: form.notes,
      });
      router.push(`/dashboard/leads/${lead.id}`);
    } catch {
      setError('Something went wrong');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto">
      <Link href="/dashboard/leads" className="text-sm text-teal-500 hover:text-teal-600 mb-4 inline-block">
        ← Back to leads
      </Link>

      <h1 className="text-2xl font-bold text-navy-500 mb-6">Add New Lead</h1>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Contact Name *</label>
          <input type="text" className="input-field" placeholder="Jane Smith"
            value={form.contact_name} onChange={(e) => setForm({ ...form, contact_name: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
          <input type="tel" className="input-field" placeholder="07123 456789"
            value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
          <input type="email" className="input-field" placeholder="jane@example.com"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input type="text" className="input-field" placeholder="123 High Street, Coventry"
            value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Issue Description</label>
          <textarea className="input-field min-h-[80px]" placeholder="What needs fixing?"
            value={form.issue} onChange={(e) => setForm({ ...form, issue: e.target.value })} rows={3} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
          <select className="input-field" value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })}>
            {['Plumbing', 'Electrical', 'Painting', 'Carpentry', 'Gardening'].map(i => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Source</label>
          <select className="input-field" value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })}>
            {['Facebook', 'Nextdoor', 'Google Search', 'Referral', 'Recommendation'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
          <textarea className="input-field min-h-[80px]" placeholder="Any additional notes..."
            value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} rows={3} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={submitting} className="btn-primary flex-1">
            {submitting ? 'Adding...' : 'Add Lead'}
          </button>
          <Link href="/dashboard/leads" className="btn-secondary px-6 py-3 text-center">Cancel</Link>
        </div>
      </form>
    </div>
  );
}