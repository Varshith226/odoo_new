import React from 'react';
import { useNavigate } from 'react-router-dom';

const PRODUCTS = [
  { id: 1, name: 'SaaS Basic', price: 29.00, desc: 'Essential features for small teams' },
  { id: 2, name: 'SaaS Pro', price: 99.00, desc: 'Advanced tools for scaling business' },
  { id: 3, name: 'Enterprise', price: 299.00, desc: 'Full unlimited access' },
];

export default function Shop() {
  const navigate = useNavigate();
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">Shop Plans</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PRODUCTS.map(p => (
          <div key={p.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6 flex flex-col">
            <h3 className="text-xl font-bold mb-2">{p.name}</h3>
            <p className="text-gray-500 mb-4 flex-1">{p.desc}</p>
            <div className="text-2xl font-bold text-primary mb-4">${p.price}<span className="text-sm text-gray-400 font-normal">/mo</span></div>
            <button 
              onClick={() => navigate('/portal/cart')}
              className="w-full bg-secondary text-white py-2 rounded hover:bg-opacity-90 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}