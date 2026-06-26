'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Lead } from '@/lib/types';

const statusColors: Record<string, string> = {
  new: 'bg-blue-100 text-blue-700',
  contacted: 'bg-yellow-100 text-yellow-700',
  booked: 'bg-green-100 text-green-700',
  completed: 'bg-purple-100 text-purple-700',
  paid: 'bg-gray-100 text-gray-700',
};

const statuses = ['', 'new', 'contacted', 'booked', 'completed', 'paid'];

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('');

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ userId: 'owner', limit: '100' });
      if (filterStatus) params.set('status', filterStatus);
      const res = await fetch(`/api/leads?${params}`);
      const data = await res.json();
      setLeads(data.leads || []);
    } catch {
      console.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [filterStatus]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <h1 className="text-2xl font-bold text-navy-500">All Leads</h1>
        <div className="flex gap-2">
          <Link href="/dashboard/leads/new" className="btn-primary text-sm px-4 py-2">
            + Add Lead
          </Link>
          <Link href="/dashboard/generate" className="btn-secondary text-sm px-4 py-2">
            ⚡ Generate
          </Link>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap mb-6">
        {statuses.map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filterStatus === s
                ? 'bg-navy-500 text-white'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-navy-300'
            }`}
          >
            {s === '' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Leads list */}
      <div className="bg-white rounded-lg shadow-sm">
        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading...</div>
        ) : leads.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            No leads found. {filterStatus ? 'Try a different filter.' : 'Generate some leads or add one manually.'}
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {leads.map((lead) => (
              <Link
                key={lead.id}
                href={`/dashboard/leads/${lead.id}`}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-navy-500">{lead.contact_name}</div>
                  <div className="text-sm text-gray-500 truncate">
                    {lead.phone} {lead.email ? `• ${lead.email}` : ''}
                  </div>
                  {lead.issue && (
                    <div className="text-sm text-gray-400 truncate mt-0.5">{lead.issue}</div>
                  )}
                </div>
                <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-gray-100'}`}>
                    {lead.status}
                  </span>
                  <span className="text-xs text-gray-400">
                    {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}