import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data.products);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };
    fetchProducts();
  }, []);

  // Filter products by title on the frontend
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
      {/* Page Title */}
      <h1 className="text-center font-bold text-2xl sm:text-3xl mb-4">
        Product Enquiry
      </h1>

      {/* Search Input */}
      <div className="mb-6 flex justify-center px-2">
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name"
          className="w-full max-w-md px-3 sm:px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
        />
      </div>

      {/* Product Grid */}
      
        {filteredProducts.length === 0 ? <p className="text-center text-gray-500 text-lg">
          No products found
        </p>
: <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"> {filteredProducts.map(p => (
          <div
            key={p.id}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-4 flex flex-col items-center text-center"
          >
            <img
              src={p.image_url}
              alt={p.name}
              className="w-full h-40 sm:h-48 object-cover rounded-md mb-4"
            />
            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
              {p.name}
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 mb-2 line-clamp-2">
              {p.short_desc}
            </p>
            <span className="text-blue-600 font-bold mb-3 text-sm sm:text-base">
              ${p.price}
            </span>
            <Link
              to={`/products/${p.id}`}
              className="inline-block px-3 sm:px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 text-sm sm:text-base"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>}
        
    </div>
  );
}

export default ProductList;