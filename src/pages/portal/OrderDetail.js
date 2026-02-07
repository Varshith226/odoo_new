import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function OrderDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <button onClick={() => navigate(-1)} className="flex items-center text-gray-500 mb-4 hover:text-primary">
        <ArrowLeft size={16} className="mr-1" /> Back to Orders
      </button>
      
      <div className="bg-white rounded shadow p-8">
        <div className="flex justify-between items-start border-b pb-6 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Order {id}</h1>
            <p className="text-gray-500 mt-1">Date: Oct 1, 2023</p>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Invoice Status</div>
            <div className="text-green-600 font-bold bg-green-50 px-3 py-1 rounded">PAID</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-gray-700 mb-2">Invoicing Address</h3>
            <p className="text-gray-600">John Doe<br/>123 Innovation Dr.<br/>Tech City, CA 90210</p>
            <p className="text-gray-600 mt-2">john@example.com</p>
          </div>
        </div>

        <table className="w-full mb-6">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-3 text-left">Product</th>
              <th className="p-3 text-center">Qty</th>
              <th className="p-3 text-right">Unit Price</th>
              <th className="p-3 text-right">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3">SaaS Pro Plan (Monthly)</td>
              <td className="p-3 text-center">1</td>
              <td className="p-3 text-right">$99.00</td>
              <td className="p-3 text-right font-medium">$99.00</td>
            </tr>
          </tbody>
        </table>

        <div className="flex justify-end">
          <div className="w-1/3 space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>$99.00</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Taxes (0%)</span>
              <span>$0.00</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t pt-2 mt-2">
              <span>Total</span>
              <span>$99.00</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}