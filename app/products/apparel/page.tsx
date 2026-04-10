import React from 'react';
import Link from 'next/link';
import Icon from '@mdi/react';
import { mdiFilterVariant, mdiChevronRight } from '@mdi/js';

import { APPAREL_CATEGORIES, PRODUCTS } from './data';

export default function ApparelProductsPage() {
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

          {/* Sidebar / Filters (Left) */}
          <aside className="w-full lg:w-72 flex-shrink-0">
            <div className="sticky top-28 bg-white rounded-2xl shadow-sm border border-slate-100 p-2">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between mb-2">
                <h2 className="font-bold text-lg text-slate-900 flex items-center gap-2">
                  <Icon path={mdiFilterVariant} size={0.8} /> Categories
                </h2>
              </div>

              <ul className="menu bg-white text-base-content w-full rounded-box">
                <li><a className="active bg-brand/10 text-brand font-bold">All Apparel</a></li>
                {APPAREL_CATEGORIES.map((cat, idx) => (
                  <li key={idx}>
                    <details>
                      <summary className="font-semibold text-slate-700">{cat.name}</summary>
                      <ul>
                        {cat.subcategories.map((sub, i) => (
                          <li key={i}>
                            <a className="text-slate-500 hover:text-brand">{sub}</a>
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
                <p className="text-slate-500 mt-1">Showing {PRODUCTS.length} products</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm font-semibold text-slate-500">Sort by:</span>
                <select className="select select-bordered select-sm w-full max-w-xs bg-white text-slate-700 font-medium border-slate-200">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest Arrivals</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {PRODUCTS.map(product => (
                <div key={product.id} className="card bg-white w-full shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 overflow-hidden group flex flex-col h-full">
                  <figure className="relative h-64 overflow-hidden bg-slate-100">
                    <Link href={`/products/apparel/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </Link>
                    <div className="absolute top-3 left-3">
                      <span className="badge border-none bg-white text-xs font-bold px-3 py-2 text-slate-800 shadow-sm">{product.category}</span>
                    </div>
                  </figure>
                  <div className="card-body p-6 flex flex-col flex-1">
                    <Link href={`/products/apparel/${product.id}`} className="card-title text-lg font-bold text-slate-900 group-hover:text-brand transition-colors line-clamp-1">
                      {product.title}
                    </Link>
                    <p className="text-slate-500 text-sm line-clamp-2 mt-1 mb-4 flex-1">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xl font-black text-slate-900">{product.price}</span>
                      <div className="card-actions justify-end">
                        <Link href={`/products/apparel/${product.id}`} className="btn btn-primary btn-sm px-6 rounded-full">Buy Now</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="flex justify-center mt-16 mb-8 mt-auto">
              <div className="join shadow-sm border border-slate-100 rounded-lg">
                <button className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-r border-slate-100">«</button>
                <button className="join-item btn btn-sm bg-brand text-white border-none">1</button>
                <button className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-none">2</button>
                <button className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-none">3</button>
                <button className="join-item btn btn-sm bg-white text-slate-600 hover:bg-slate-50 border-l border-slate-100">»</button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}
