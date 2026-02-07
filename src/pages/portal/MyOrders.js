import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function MyOrders() {
  const navigate = useNavigate();
  // Mock Data
  const orders = [
    { id: 'S0001', date: '2023-10-01', total: 99.00, status: 'Paid' },
    { id: 'S0002', date: '2023-11-01', total: 99.00, status: 'Paid' },
  ];

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Orders</h1>
      <div className="bg-white rounded shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4">Order ID</th>
              <th className="p-4">Date</th>
              <th className="p-4">Total</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr 
                key={o.id} 
                onClick={() => navigate(`/portal/orders/${o.id}`)}
                className="border-b hover:bg-gray-50 cursor-pointer"
              >
                <td className="p-4 font-medium text-primary">{o.id}</td>
                <td className="p-4">{o.date}</td>
                <td className="p-4">${o.total.toFixed(2)}</td>
                <td className="p-4"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}