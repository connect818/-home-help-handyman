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

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const [lead, setLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const fetchLead = useCallback(async () => {
    try {
      const res = await fetch(`/api/leads/${params.id}`);
      if (!res.ok) throw new Error('Not found');
      const data = await res.json();
      setLead(data);
      setNotes(data.notes || '');
    } catch {
      setMessage('Lead not found');
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchLead();
  }, [fetchLead]);

  async function updateStatus(newStatus: string) {
    if (!lead) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLead({ ...lead, status: newStatus as Lead['status'] });
        setMessage(`Status updated to ${newStatus}`);
      }
    } catch {
      setMessage('Failed to update status');
    } finally {
      setSaving(false);
    }
  }

  async function saveNotes() {
    if (!lead) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/leads/${lead.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      });
      if (res.ok) {
        setMessage('Notes saved');
      }
    } catch {
      setMessage('Failed to save notes');
    } finally {
      setSaving(false);
    }
  }

  const statusSequence = ['new', 'contacted', 'booked', 'completed', 'paid'];

  if (loading) {
    return <div className="p-8 text-center text-gray-400">Loading...</div>;
  }

  if (!lead) {
    return (
      <div className="p-8 text-center">
        <p className="text-gray-500 mb-4">Lead not found</p>
        <Link href="/dashboard/leads" className="text-teal-500 hover:text-teal-600">← Back to leads</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Link href="/dashboard/leads" className="text-sm text-teal-500 hover:text-teal-600 mb-4 inline-block">
        ← Back to leads
      </Link>

      {message && (
        <div className="bg-teal-50 border border-teal-200 text-teal-700 px-4 py-3 rounded-lg text-sm mb-4">
          {message}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy-500">{lead.contact_name}</h1>
            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${statusColors[lead.status]}`}>
              {lead.status}
            </span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-gray-400 w-20">📞 Phone</span>
            <a href={`tel:${lead.phone}`} className="text-teal-500 hover:text-teal-600">{lead.phone}</a>
          </div>
          {lead.email && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 w-20">📧 Email</span>
              <span>{lead.email}</span>
            </div>
          )}
          {lead.address && (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 w-20">📍 Address</span>
              <span>{lead.address}</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 w-20">📂 Issue</span>
            <span>{lead.issue || 'Not specified'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 w-20">📅 Date</span>
            <span>{new Date(lead.created_at).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-gray-400 w-20">🔍 Source</span>
            <span>{lead.source}</span>
          </div>
        </div>

        {/* Status update buttons */}
        <div className="border-t border-gray-100 pt-4">
          <h3 className="font-semibold text-navy-500 mb-3">Update Status</h3>
          <div className="flex flex-wrap gap-2">
            {statusSequence.map((s) => {
              const currentIdx = statusSequence.indexOf(lead.status);
              const btnIdx = statusSequence.indexOf(s);
              const isPast = btnIdx < currentIdx;
              const isCurrent = s === lead.status;
              const isNext = btnIdx === currentIdx + 1;

              let btnClass = 'px-4 py-2 rounded-lg text-sm font-medium border transition-colors ';
              if (isCurrent) {
                btnClass += 'bg-navy-500 text-white border-navy-500';
              } else if (isNext) {
                btnClass += 'bg-teal-500 text-white border-teal-500 hover:bg-teal-600';
              } else if (isPast) {
                btnClass += 'bg-gray-50 text-gray-400 border-gray-200';
              } else {
                btnClass += 'bg-white text-gray-400 border-gray-200 opacity-50';
              }

              return (
                <button
                  key={s}
                  onClick={() => updateStatus(s)}
                  disabled={!isNext && !isCurrent || saving}
                  className={btnClass}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="font-semibold text-navy-500 mb-3">Notes</h3>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add notes about this job..."
          className="input-field min-h-[120px] resize-y mb-3"
          rows={4}
        />
        <button
          onClick={saveNotes}
          disabled={saving}
          className="btn-primary text-sm px-4 py-2"
        >
          {saving ? 'Saving...' : 'Save Notes'}
        </button>
      </div>
    </div>
  );
}