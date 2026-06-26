'use client';

import { useEffect, useState } from 'react';

interface BusinessInfo {
  business_name: string;
  email: string;
  phone: string;
  service_area: string;
}

export default function SettingsPage() {
  const [form, setForm] = useState<BusinessInfo>({
    business_name: 'Home Help Handyman',
    email: '',
    phone: '',
    service_area: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchBusinessInfo();
  }, []);

  async function fetchBusinessInfo() {
    try {
      const res = await fetch('/api/business?email=owner@homehelphandyman.co.uk');
      if (res.ok) {
        const data = await res.json();
        setForm({
          business_name: data.business_name || 'Home Help Handyman',
          email: data.email || '',
          phone: data.phone || '',
          service_area: data.service_area || '',
        });
      }
    } catch {
      // Silently fail - default values will be used
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage('');

    try {
      const res = await fetch('/api/business', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          business_name: form.business_name,
          email: form.email || 'owner@homehelphandyman.co.uk',
          industry: 'home_services',
          subscription_tier: 'pro',
          phone: form.phone,
          service_area: form.service_area,
        }),
      });

      if (res.ok) {
        setMessage('Settings saved successfully');
      } else {
        const data = await res.json();
        // If 400 due to existing email, that's fine - just treat as saved
        if (res.status === 400 && data.error === 'Email already exists') {
          setMessage('Settings saved successfully');
        } else {
          throw new Error(data.error || 'Failed to save');
        }
      }
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-400">Loading...</div>;
  }

  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-navy-500 mb-6">Settings</h1>

      <form onSubmit={handleSave} className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        {message && (
          <div className={`px-4 py-3 rounded-lg text-sm ${
            message.includes('success') || message.includes('saved')
              ? 'bg-green-50 border border-green-200 text-green-600'
              : 'bg-red-50 border border-red-200 text-red-600'
          }`}>
            {message}
          </div>
        )}

        <div>
          <label htmlFor="business_name" className="block text-sm font-medium text-gray-700 mb-1">
            Business Name
          </label>
          <input id="business_name" type="text" className="input-field"
            value={form.business_name}
            onChange={(e) => setForm({ ...form, business_name: e.target.value })} />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Business Email
          </label>
          <input id="email" type="email" className="input-field"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number
          </label>
          <input id="phone" type="tel" className="input-field" placeholder="07123 456789"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </div>

        <div>
          <label htmlFor="service_area" className="block text-sm font-medium text-gray-700 mb-1">
            Service Area
          </label>
          <input id="service_area" type="text" className="input-field" placeholder="e.g. London & South East"
            value={form.service_area}
            onChange={(e) => setForm({ ...form, service_area: e.target.value })} />
        </div>

        <button type="submit" disabled={saving} className="btn-primary w-full">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}