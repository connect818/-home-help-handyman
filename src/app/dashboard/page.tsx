'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { Lead } from '@/lib/types';

export default function DashboardPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ new: 0, active: 0, booked: 0 });

  const fetchLeads = useCallback(async () => {
    try {
      const res = await fetch('/api/leads?userId=owner&limit=5');
      const data = await res.json();
      const all = data.leads || [];
      setLeads(all);

      const allRes = await fetch('/api/leads?userId=owner&limit=1000');
      const allData = await allRes.json();
      const allLeads = allData.leads || [];

      setStats({
        new: allLeads.filter((l: Lead) => l.status === 'new').length,
        active: allLeads.filter((l: Lead) => !['completed', 'paid'].includes(l.status)).length,
        booked: allLeads.filter((l: Lead) => l.status === 'booked').length,
      });
    } catch {
      console.error('Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  const statusColors: Record<string, string> = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    booked: 'bg-green-100 text-green-700',
    completed: 'bg-purple-100 text-purple-700',
    paid: 'bg-gray-100 text-gray-700',
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-navy-500">Dashboard</h1>
        <div className="flex gap-2">
          <Link href="/dashboard/leads/new" className="btn-primary text-sm px-4 py-2">
            + Add Lead
          </Link>
          <Link href="/dashboard/generate" className="btn-secondary text-sm px-4 py-2">
            ⚡ Generate
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: 'New Leads', value: stats.new, color: 'border-l-blue-500' },
          { label: 'Active Jobs', value: stats.active, color: 'border-l-teal-500' },
          { label: 'Booked', value: stats.booked, color: 'border-l-green-500' },
        ].map((stat) => (
          <div
            key={stat.label}
            className={`bg-white rounded-lg shadow-sm border-l-4 ${stat.color} p-4 animate-slide-up`}
          >
            <div className="text-2xl font-bold text-navy-500">{loading ? '...' : stat.value}</div>
            <div className="text-sm text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Recent leads */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h2 className="font-semibold text-navy-500">Recent Leads</h2>
          <Link href="/dashboard/leads" className="text-sm text-teal-500 hover:text-teal-600">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {loading ? (
            <div className="p-8 text-center text-gray-400">Loading...</div>
          ) : leads.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              No leads yet. Generate some or add one manually.
            </div>
          ) : (
            leads.map((lead) => (
              <Link
                key={lead.id}
                href={`/dashboard/leads/${lead.id}`}
                className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-navy-500 truncate">{lead.contact_name}</div>
                  <div className="text-sm text-gray-500 truncate">{lead.issue || lead.industry || 'No issue listed'}</div>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[lead.status] || 'bg-gray-100'}`}>
                    {lead.status}
                  </span>
                  <span className="text-xs text-gray-400">
                  {new Date(lead.created_at).toLocaleDateString()}
                  </span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}