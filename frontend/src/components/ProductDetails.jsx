import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import EnquiryForm from './EnquiryForm';
import { api } from '../services/api';

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!product) {
    return <p className="text-center text-gray-500 mt-10">Loading...</p>;
  }

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 bg-white rounded-lg shadow-md mt-10">
      {/* Responsive layout: image + info side by side on md+ */}
      <div className="flex flex-col md:flex-row gap-6">
        {/* Product Image */}
        <div className="md:w-1/2">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-64 sm:h-80 object-cover rounded-md"
          />
        </div>

        {/* Product Info */}
        <div className="md:w-1/2 flex flex-col">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
            {product.name}
          </h2>
          <p className="text-gray-600 mb-4 text-sm sm:text-base">
            {product.long_desc}
          </p>
          <span className="text-lg sm:text-xl font-semibold text-blue-600 mb-6">
            ${product.price}
          </span>

          {/* Enquiry Form */}
          <EnquiryForm productId={product.id} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;