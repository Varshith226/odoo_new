import React from 'react';

export default function MySubscription() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Subscription</h1>
      
      {/* Active Plan Card */}
      <div className="bg-white rounded-lg shadow p-6 mb-8 border-l-4 border-green-500">
        <div className="flex justify-between items-start">
          <div>
            <span className="uppercase tracking-wide text-xs font-bold text-gray-500">Current Plan</span>
            <h2 className="text-3xl font-bold text-primary mt-1">SaaS Pro Monthly</h2>
            <div className="flex items-center gap-2 mt-2">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">Active</span>
              <span className="text-gray-500 text-sm">Renews on Nov 1, 2023</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">$99.00</p>
            <p className="text-sm text-gray-500">/ month</p>
          </div>
        </div>
        <div className="mt-6 flex gap-4">
            <button className="text-primary hover:underline">Change Plan</button>
            <button className="text-red-500 hover:underline">Cancel Subscription</button>
        </div>
      </div>

      {/* Invoice History */}
      <h3 className="text-lg font-bold mb-4">Last Invoices</h3>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Invoice #</th>
              <th className="p-4">Date</th>
              <th className="p-4">Amount</th>
              <th className="p-4">PDF</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-4">INV/2023/001</td>
              <td className="p-4">Oct 1, 2023</td>
              <td className="p-4">$99.00</td>
              <td className="p-4 text-blue-500 cursor-pointer">Download</td>
            </tr>
            <tr className="border-b">
              <td className="p-4">INV/2023/002</td>
              <td className="p-4">Sep 1, 2023</td>
              <td className="p-4">$99.00</td>
              <td className="p-4 text-blue-500 cursor-pointer">Download</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}