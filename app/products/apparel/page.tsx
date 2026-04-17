"use client";

import React from 'react';
import Link from 'next/link';
import Icon from '@mdi/react';
import { mdiArrowRight } from '@mdi/js';

const SUB_CATEGORIES = [
  {
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80",
    description: "Premium and basic t-shirts ready for custom branding."
  },
  {
    name: "Hoodies and Sweatshirts",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
    description: "Warm and cozy fleece outerwear for your corporate needs."
  },
  {
    name: "Jersey",
    image: "https://images.unsplash.com/photo-1580087433295-ab2600c10228?auto=format&fit=crop&w=600&q=80",
    description: "High performance jerseys tailored for sports and activewear."
  }
];

export default function ApparelSubCategoriesPage() {
  return (
    <main className="flex-1 w-full bg-slate-50 relative z-0">
      <div className="bg-white border-b border-slate-100 py-2 sm:py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="breadcrumbs text-xs sm:text-sm overflow-x-auto no-scrollbar">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/categories">Categories</Link></li>
              <li>Apparel</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">Apparel Collection</h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto">Select a category to view our wide range of premium products.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SUB_CATEGORIES.map((cat, idx) => (
             <Link 
              key={idx} 
              href={`/products/apparel/collection?category=${encodeURIComponent(cat.name)}`}
              className="group bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={cat.image} 
                  alt={cat.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-60"></div>
              </div>
              <div className="p-8 flex flex-col items-center text-center flex-1">
                <h2 className="text-2xl font-bold text-slate-900 mb-2">{cat.name}</h2>
                <p className="text-slate-500 mb-6 flex-1">{cat.description}</p>
                
                <span className="inline-flex items-center gap-2 text-[#2D9ED8] font-bold uppercase tracking-widest text-sm group-hover:text-amber-500 transition-colors">
                  Explore <Icon path={mdiArrowRight} size={0.8} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
