"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Icon from '@mdi/react';
import { mdiFilterVariant, mdiChevronRight, mdiHeartOutline, mdiCartOutline } from '@mdi/js';

import { APPAREL_CATEGORIES, PRODUCTS } from './data';

export default function ApparelProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Apparel");
  const [sortBy, setSortBy] = useState("Featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);
  
  const ITEMS_PER_PAGE = 6;

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS;
    if (selectedCategory !== "All Apparel") {
       result = result.filter(p => p.category === selectedCategory);
    }
    
    switch (sortBy) {
      case "Price: Low to High":
        result = [...result].sort((a, b) => parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, '')));
        break;
      case "Price: High to Low":
        result = [...result].sort((a, b) => parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, '')));
        break;
      default:
        break;
    }
    return result;
  }, [selectedCategory, sortBy]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE) || 1;
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <main className="flex-1 w-full bg-slate-50 relative z-0">
      <div className="bg-white border-b border-slate-100 py-4 px-6 lg:px-12">
        <div className="max-w-[1600px] mx-auto">
          <div className="breadcrumbs text-sm">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li>Apparel</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden w-full mb-2">
            <button 
              className="btn btn-outline btn-block rounded-xl border-slate-200 text-slate-700 bg-white" 
              onClick={() => setShowFilters(!showFilters)}
            >
              <Icon path={mdiFilterVariant} size={0.8} /> {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>
          </div>

          {/* Sidebar / Filters (Left) */}
          <aside className={`w-full lg:w-72 flex-shrink-0 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <div className="sticky top-28 bg-white rounded-2xl shadow-sm border border-slate-100 p-2">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Icon path={mdiFilterVariant} size={0.8} /> Categories
                </h2>
              </div>

              <ul className="menu bg-base-200 rounded-box w-full">
                <li>
                  <button 
                    onClick={() => { setSelectedCategory("All Apparel"); setCurrentPage(1); }}
                    className={selectedCategory === "All Apparel" ? "active" : ""}
                  >
                    All Apparel
                  </button>
                </li>
                {APPAREL_CATEGORIES.map((cat, idx) => (
                  <li key={idx}>
                    <details open>
                      <summary className="font-bold">{cat.name}</summary>
                      <ul>
                        {cat.subcategories.map((sub, i) => (
                          <li key={i}>
                            <button 
                              onClick={() => { setSelectedCategory(sub); setCurrentPage(1); }}
                              className={selectedCategory === sub ? "active" : ""}
                            >
                              {sub}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Product Grid (Right) */}
          <div className="flex-1">
            <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-black text-slate-900 tracking-tight">Apparel Collection</h1>
                <p className="text-slate-500 mt-1">Showing {filteredProducts.length} products</p>
              </div>

              <div className="flex items-center gap-3">
                <label htmlFor="sort-by" className="text-sm font-semibold text-slate-500 whitespace-nowrap">Sort by:</label>
                <select 
                  id="sort-by"
                  value={sortBy}
                  onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
                  className="select select-bordered select-sm w-full max-w-xs bg-white text-slate-700 font-medium border-slate-200"
                >
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-3 sm:gap-6">
              {paginatedProducts.length > 0 ? paginatedProducts.map(product => (
                <div key={product.id} className="card bg-white w-full shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 overflow-hidden group flex flex-col h-full rounded-2xl relative">
                  <figure className="relative h-48 sm:h-64 overflow-hidden bg-slate-50">
                    <Link href={`/products/apparel/${product.id}`} className="w-full h-full block">
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="absolute top-3 left-3 hidden sm:block">
                      <span className="badge border-none bg-white text-xs font-bold px-3 py-2 text-slate-800 shadow-sm">{product.category}</span>
                    </div>
                    {/* Mobile heart icon outline */}
                    <button className="absolute top-3 right-3 text-slate-400 hover:text-red-500 sm:hidden bg-white/70 backdrop-blur-md p-1.5 rounded-full z-10 transition-colors shadow-sm border border-slate-100/50">
                      <Icon path={mdiHeartOutline} size={0.7} />
                    </button>
                  </figure>
                  <div className="card-body p-3 sm:p-6 flex flex-col flex-1">
                    <Link href={`/products/apparel/${product.id}`} className="card-title text-sm sm:text-lg font-bold text-slate-900 group-hover:text-brand transition-colors line-clamp-1 leading-tight sm:leading-normal">
                      {product.title}
                    </Link>
                    <p className="text-slate-500 text-sm line-clamp-2 mt-1 mb-4 flex-1 hidden sm:block">
                      {product.description}
                    </p>
                    <div className="flex items-end justify-between mt-auto pt-2 sm:pt-0">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-slate-300 font-semibold tracking-wide sm:hidden leading-none mb-1">Price:</span>
                        <span className="text-sm sm:text-xl font-black text-slate-900 leading-none">{product.price}</span>
                      </div>
                      <div className="card-actions justify-end">
                        <Link href={`/products/apparel/${product.id}`} className="btn bg-[#2a0e8d] hover:bg-[#1f096a] text-white border-none w-8 h-8 sm:w-10 sm:h-10 min-h-0 p-0 rounded-lg flex items-center justify-center sm:hidden shadow-md">
                          <Icon path={mdiCartOutline} size={0.7} />
                        </Link>
                        <Link href={`/products/apparel/${product.id}`} className="btn btn-primary btn-sm px-6 rounded-full hidden sm:inline-flex">Buy Now</Link>
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-full py-20 text-center">
                  <h3 className="text-xl font-bold text-slate-600">No products found</h3>
                  <p className="text-slate-500 mt-2">Try adjusting your filters.</p>
                </div>
              )}
            </div>

            {/* Dynamic Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-16 mb-8 mt-auto">
                <nav aria-label="Pagination" className="join shadow-sm border border-slate-100 rounded-lg">
                  <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-r border-slate-100 disabled:opacity-50"
                  >
                    «
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => handlePageChange(i + 1)}
                      className={`join-item btn btn-sm border-none ${currentPage === i + 1 ? 'bg-brand text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                    >
                      {i + 1}
                    </button>
                  ))}
                  <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-100 disabled:opacity-50"
                  >
                    »
                  </button>
                </nav>
              </div>
            )}

          </div>

        </div>
      </div>
    </main>
  );
}
