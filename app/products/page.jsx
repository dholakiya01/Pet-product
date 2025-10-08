'use client'
import React, { useState } from 'react';
import { ShoppingCart, Heart, Star, ChevronRight, Dog, Cat, Bird, Fish, CatIcon } from 'lucide-react';
import { categories } from '../data';

export default function ProductsPage() {
  const [favorites, setFavorites] = useState({});
  const [expandedCategories, setExpandedCategories] = useState({});

  const toggleFavorite = (productId) => {
    setFavorites(prev => ({
      ...prev,
      [productId]: !prev[productId]
    }));
  };

  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const getVisibleProducts = (category) => {
    return expandedCategories[category.id] 
      ? category.products 
      : category.products.slice(0, 5);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 bg-light">
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Our Premium
            <span className='text-green'> Pet Products</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover high-quality products for your beloved pets. From nutritious food to fun toys, we have everything your furry friends need!
          </p>
        </div>

        {/* Categories */}
        {categories.map((category, categoryIndex) => {
          const IconComponent = category.icon;
          const visibleProducts = getVisibleProducts(category);
          const hasMore = category.products.length > 5;
          const isExpanded = expandedCategories[category.id];

          return (
            <div id={category.id} key={category.id} className="mb-16">
              {/* Category Header */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div 
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: category.color }}
                  >
                    <IconComponent size={28} className="text-gray-800" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                    {category.name}
                  </h2>
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {category.products.length} Products
                </div>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                {visibleProducts.map((product, index) => (
                  <div id={product.id}
                    key={product.id}
                    className="group bg-cream relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                    style={{ 
                      animation: `fadeInUp 0.5s ease-out ${index * 0.1}s backwards`
                    }}
                  >
                    {/* Product Image */}
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      
                      {/* Tag */}
                      {product.tag && (
                        <div 
                          className="absolute bg-green top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white"
                        >
                          {product.tag}
                        </div>
                      )}

                      {/* Favorite Button */}
                      <button
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110"
                      >
                        <Heart
                          size={20}
                          className={favorites[product.id] ? 'fill-red-500 text-red-500' : 'text-gray-600'}
                        />
                      </button>

                      {/* Quick Add Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button 
                          className="px-6 py-3 text-green bg-white rounded-full font-semibold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                        >
                          <ShoppingCart size={18} />
                          Add to Cart
                        </button>
                      </div>
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <h3 className="font-bold text-gray-900 mb-2 text-sm sm:text-base line-clamp-2 group-hover:text-clip">
                        {product.name}
                      </h3>
                      
                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star size={14} fill="#A0C878" className='text-green'/>
                          <span className="text-sm font-semibold text-gray-800">
                            {product.rating}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          ({product.reviews})
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center justify-between">
                        <span className="text-xl font-bold text-green">
                          ${product.price}
                        </span>
                        <button 
                          className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 bg-lightGreen"
                        >
                          <ShoppingCart size={18} className='text-green'/>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* View More Button */}
              {hasMore && (
                <div className="text-center mt-8">
                  <button
                    onClick={() => toggleCategory(category.id)}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
                    style={{ 
                      backgroundColor: isExpanded ? '#FAF6E9' : category.color,
                      color: 'black',
                      border: `2px solid ${category.color}`
                    }}
                  >
                    {isExpanded ? 'Show Less' : 'View More Products'}
                    <ChevronRight 
                      size={20} 
                      className={`transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`}
                    />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}