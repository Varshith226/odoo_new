import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const navigate = useNavigate();
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      <div className="bg-white p-6 rounded shadow">
        <table className="w-full mb-6">
          <thead className="border-b">
            <tr>
              <th className="text-left pb-4">Product</th>
              <th className="text-center pb-4">Qty</th>
              <th className="text-right pb-4">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="py-4 font-medium">SaaS Pro Plan</td>
              <td className="py-4 text-center">1</td>
              <td className="py-4 text-right">$99.00</td>
            </tr>
          </tbody>
        </table>
        <div className="flex justify-end border-t pt-4">
          <div className="text-right">
            <p className="text-gray-500">Subtotal: $99.00</p>
            <p className="text-xl font-bold mt-2">Total: $99.00</p>
            <button 
              onClick={() => navigate('/portal/orders')}
              className="mt-4 bg-primary text-white px-6 py-2 rounded hover:bg-opacity-90"
            >
              Checkout & Pay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}