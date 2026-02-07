import React from 'react';

export default function PortalHome() {
  return (
    <div className="p-8">
      <div className="bg-white p-8 rounded shadow text-center">
        <h1 className="text-2xl font-bold mb-4">Welcome to Your Portal</h1>
        <p className="text-gray-600 mb-6">Manage your subscriptions and view your invoices here.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border p-6 rounded hover:border-primary cursor-pointer transition">
            <h3 className="font-bold text-lg mb-2">My Quotations</h3>
            <p className="text-3xl font-light">1</p>
          </div>
          <div className="border p-6 rounded hover:border-primary cursor-pointer transition">
            <h3 className="font-bold text-lg mb-2">My Subscriptions</h3>
            <p className="text-3xl font-light">2</p>
          </div>
          <div className="border p-6 rounded hover:border-primary cursor-pointer transition">
            <h3 className="font-bold text-lg mb-2">Invoices</h3>
            <p className="text-3xl font-light">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}