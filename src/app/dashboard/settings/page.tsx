'use client';

export default function SettingsPage() {
  return (
    <div className="max-w-lg mx-auto">
      <h1 className="text-2xl font-bold text-navy-500 mb-6">Settings</h1>

      <div className="bg-white rounded-lg shadow-sm p-6 space-y-4">
        <div className="pb-4 border-b border-gray-100">
          <h2 className="font-semibold text-navy-500 mb-3">Business Info</h2>
          <div className="space-y-2 text-sm">
            <div><span className="text-gray-400 w-24 inline-block">Business</span> <span className="font-medium">Home Help Handyman</span></div>
            <div><span className="text-gray-400 w-24 inline-block">Email</span> <span>owner@homehelphandyman.co.uk</span></div>
            <div><span className="text-gray-400 w-24 inline-block">Phone</span> <span>07412 345678</span></div>
            <div><span className="text-gray-400 w-24 inline-block">Service Area</span> <span>Coventry & West Midlands</span></div>
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-navy-500 mb-3">About This Tool</h2>
          <p className="text-sm text-gray-600">
            This lead management tool stores all data in your browser&apos;s localStorage.
            Data is not synced across devices. To backup your data, use the export feature.
          </p>
        </div>
      </div>
    </div>
  );
}