'use client';

import { useState } from 'react';

export default function GeneratePage() {
  const [generating, setGenerating] = useState(false);
  const [result, setResult] = useState<{ count: number } | null>(null);
  const [error, setError] = useState('');

  async function handleGenerate() {
    setGenerating(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/leads/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'owner' }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Generation failed');
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto text-center">
      <h1 className="text-2xl font-bold text-navy-500 mb-4">Generate Leads</h1>
      <p className="text-gray-600 mb-8">
        Pull fresh leads from the pool and add them to your pipeline. Each batch adds up to 20 new leads.
      </p>

      {result && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-lg mb-6 animate-slide-up">
          <div className="text-3xl font-bold mb-1">{result.count}</div>
          <div className="text-sm">new leads generated!</div>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
          {error}
        </div>
      )}

      <button
        onClick={handleGenerate}
        disabled={generating}
        className="bg-teal-500 hover:bg-teal-600 text-white px-10 py-5 rounded-xl font-bold text-lg transition-all duration-200 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3 mx-auto"
      >
        <span className="text-2xl">⚡</span>
        {generating ? 'Generating...' : 'Generate New Leads'}
      </button>

      {result && (
        <div className="mt-6">
          <a
            href="/dashboard/leads"
            className="text-teal-500 hover:text-teal-600 font-semibold"
          >
            View my leads →
          </a>
        </div>
      )}
    </div>
  );
}