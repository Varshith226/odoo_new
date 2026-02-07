import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Plus } from 'lucide-react';

const SUBS = [
  { id: 'SUB/2023/001', customer: 'Acme Corp', nextDate: 'Nov 24, 2023', total: 33.35, status: 'Active' },
  { id: 'SUB/2023/002', customer: 'Globex Inc', nextDate: 'Dec 01, 2023', total: 120.00, status: 'Draft' },
  { id: 'SUB/2023/003', customer: 'Soylent Corp', nextDate: '-', total: 29.00, status: 'Closed' },
];

export default function SubscriptionList() {
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Subscriptions</h1>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 px-4 py-2 border rounded bg-white hover:bg-gray-50">
             <Filter size={18} /> Filter
           </button>
           <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded shadow hover:bg-opacity-90">
             <Plus size={18} /> Create
           </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b text-sm text-gray-600">
            <tr>
              <th className="p-4">Reference</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Next Invoice</th>
              <th className="p-4 text-right">Recurring Total</th>
              <th className="p-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {SUBS.map((s) => (
              <tr 
                key={s.id} 
                onClick={() => navigate(`/app/subscriptions/${s.id}`)}
                className="hover:bg-gray-50 cursor-pointer transition"
              >
                <td className="p-4 font-bold text-primary">{s.id}</td>
                <td className="p-4 font-medium">{s.customer}</td>
                <td className="p-4 text-gray-500">{s.nextDate}</td>
                <td className="p-4 text-right font-medium">${s.total.toFixed(2)}</td>
                <td className="p-4 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase
                    ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 
                      s.status === 'Draft' ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-200 text-gray-600'}`}>
                    {s.status}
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