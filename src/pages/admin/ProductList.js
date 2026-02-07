import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus } from 'lucide-react';

const MOCK_PRODUCTS = [
  { id: 1, name: 'SaaS Basic', price: 29.00, cost: 5.00, type: 'Service' },
  { id: 2, name: 'SaaS Pro', price: 99.00, cost: 15.00, type: 'Service' },
  { id: 3, name: 'Implementation Fee', price: 500.00, cost: 200.00, type: 'One-time' },
];

export default function ProductList() {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>
        <button 
          onClick={() => navigate('/app/products/new')}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded shadow hover:bg-opacity-90 transition"
        >
          <Plus size={18} /> New
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Product Name</th>
              <th className="p-4 font-semibold text-gray-600">Sales Price</th>
              <th className="p-4 font-semibold text-gray-600">Cost</th>
              <th className="p-4 font-semibold text-gray-600">Type</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_PRODUCTS.map((product) => (
              <tr key={product.id} className="border-b hover:bg-gray-50 cursor-pointer">
                <td className="p-4">{product.name}</td>
                <td className="p-4">${product.price.toFixed(2)}</td>
                <td className="p-4">${product.cost.toFixed(2)}</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {product.type}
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