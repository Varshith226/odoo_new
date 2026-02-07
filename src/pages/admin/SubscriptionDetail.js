import React from 'react';

export default function SubscriptionDetail() {
  // Placeholder detail view for a subscription
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">Subscription Detail</h2>
      <div className="bg-white rounded shadow p-6">
        <p className="text-gray-700">Select a subscription from the list to view details.</p>
        <div className="mt-4">
          <p><strong>ID:</strong> 12345</p>
          <p><strong>Customer:</strong> ACME Corp</p>
          <p><strong>Plan:</strong> SaaS Pro</p>
          <p><strong>Status:</strong> Active</p>
        </div>
      </div>
    </div>
  );
}
