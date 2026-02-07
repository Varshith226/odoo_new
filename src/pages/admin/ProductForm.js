import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProductForm() {
  const navigate = useNavigate();

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">New Product</h1>
      <div className="bg-white p-6 rounded shadow-sm">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
            <input className="w-full p-2 border rounded" placeholder="e.g. Gold Subscription" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sales Price</label>
              <input type="number" className="w-full p-2 border rounded" placeholder="0.00" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Cost</label>
              <input type="number" className="w-full p-2 border rounded" placeholder="0.00" />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => navigate(-1)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded">
              Cancel
            </button>
            <button onClick={() => navigate('/app/products')} className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-90">
              Save Product
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}