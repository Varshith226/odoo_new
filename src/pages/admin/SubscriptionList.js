import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';

const SUBS = [
  { id: 'SUB/2023/001', customer: 'Acme Corp', plan: 'Monthly Standard', total: 113.85, status: 'Active' },
  { id: 'SUB/2023/002', customer: 'Globex Inc', plan: 'Yearly Pro', total: 1200.00, status: 'Draft' },
  { id: 'SUB/2023/003', customer: 'Soylent Corp', plan: 'Monthly Basic', total: 29.00, status: 'Closed' },
];

export default function SubscriptionList() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Subscriptions</h1>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-3 py-2 bg-white border rounded shadow-sm">
            <Filter size={16} /> Filters
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded shadow hover:bg-opacity-90">
            Create
          </button>
        </div>
      </div>

      <div className="bg-white rounded shadow overflow-hidden">
        {/* Search Bar */}
        <div className="p-4 border-b flex items-center gap-2">
          <Search size={20} className="text-gray-400" />
          <input 
            placeholder="Search subscriptions..." 
            className="flex-1 outline-none text-sm"
          />
        </div>

        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Reference</th>
              <th className="p-4 font-semibold text-gray-600">Customer</th>
              <th className="p-4 font-semibold text-gray-600">Plan</th>
              <th className="p-4 font-semibold text-gray-600 text-right">Total</th>
              <th className="p-4 font-semibold text-gray-600 text-center">Status</th>
            </tr>
          </thead>
          <tbody>
            {SUBS.map((sub) => (
              <tr 
                key={sub.id} 
                onClick={() => navigate(`/app/subscriptions/${sub.id}`)}
                className="border-b hover:bg-gray-50 cursor-pointer transition"
              >
                <td className="p-4 font-medium text-primary">{sub.id}</td>
                <td className="p-4">{sub.customer}</td>
                <td className="p-4">{sub.plan}</td>
                <td className="p-4 text-right">${sub.total.toFixed(2)}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold
                    ${sub.status === 'Active' ? 'bg-green-100 text-green-700' : 
                      sub.status === 'Draft' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-200 text-gray-600'}`}>
                    {sub.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}