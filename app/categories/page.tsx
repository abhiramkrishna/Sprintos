"use client";
import React from 'react';
import Icon from '@mdi/react';
import { mdiArrowRight, mdiLayersOutline, mdiTshirtVOutline, mdiCameraOutline, mdiNotebookOutline, mdiPackageVariantClosed, mdiMonitorCellphone, mdiGiftOutline, mdiCupOutline } from '@mdi/js';
import Link from 'next/link';

const CATEGORIES = [
  {
    title: "Apparel",
    description: "Custom t-shirts, hoodies, and professional workwear tailored for your brand.",
    icon: mdiTshirtVOutline,
    color: "bg-[#e1f0ff]",
    pillColor: "bg-[#cce5ff]",
    links: ["Short Sleeve", "Long Sleeve", "V-Neck", "Performance", "Hoodies", "Jackets"]
  },
  {
    title: "Photo Gifts",
    description: "Preserve your most cherished memories with high-quality custom photo prints and gifts.",
    icon: mdiCameraOutline,
    color: "bg-[#ffebd6]",
    pillColor: "bg-[#ffdab8]",
    links: ["Canvas Prints", "Metal Prints", "Acrylic", "Photo Books", "Wall Calendars"]
  },
  {
    title: "Stationery",
    description: "Professional business cards, flyers, and marketing materials that make an impact.",
    icon: mdiNotebookOutline,
    color: "bg-[#e9e0fb]",
    pillColor: "bg-[#d4c1f9]",
    links: ["Business Cards", "Flyers", "Postcards", "Brochures", "Letterheads"]
  },
  {
    title: "Packaging",
    description: "Custom boxes, labels, and shipping materials designed to protect and impress.",
    icon: mdiPackageVariantClosed,
    color: "bg-[#dcf4e6]",
    pillColor: "bg-[#c2edda]",
    links: ["Mailer Boxes", "Product Boxes", "Shipping Boxes", "Roll Labels", "Sheet Stickers"]
  },
  {
    title: "Signage",
    description: "Bold banners, yard signs, and aluminum displays for maximum visibility.",
    icon: mdiLayersOutline,
    color: "bg-[#ffe1e8]",
    pillColor: "bg-[#ffcbd5]",
    links: ["Vinyl Banners", "Retractable Banners", "Yard Signs", "Aluminum Signs"]
  },
  {
    title: "Corporate Gifts",
    description: "Premium branded merchandise for employees, clients, and partners.",
    icon: mdiGiftOutline,
    color: "bg-[#fff2cc]",
    pillColor: "bg-[#ffe699]",
    links: ["Power Banks", "USB Drives", "Speakers", "Pens", "Notebooks", "Padfolios"]
  },
  {
    title: "Drinkware",
    description: "Customized mugs, water bottles, and tumblers for home or office.",
    icon: mdiCupOutline,
    color: "bg-[#d6f5f5]",
    pillColor: "bg-[#adf0f0]",
    links: ["Ceramic Mugs", "Travel Mugs", "Water Bottles", "Insulated Bottles"]
  },
  {
    title: "Technology",
    description: "Branded tech accessories and electronic gifts for the modern workplace.",
    icon: mdiMonitorCellphone,
    color: "bg-[#e2e8f0]",
    pillColor: "bg-[#cbd5e1]",
    links: ["Phone Cases", "Laptop Sleeves", "Mouse Pads", "Wireless Chargers"]
  }
];

export default function CategoriesPage() {
  return (
    <main className="flex-1 w-full bg-white relative z-0">
      {/* Hero Header */}
      <section className="bg-slate-900 py-20 px-6 lg:px-12 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none translate-x-1/4">
          {/* Abstract background shape */}
          <div className="w-full h-full bg-gradient-to-br from-brand to-transparent blur-3xl rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-2xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand/20 border border-brand/30 text-brand text-xs font-bold uppercase tracking-widest mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
                </span>
                Explore All Collections
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
                Quality that <span className="text-brand">speaks</span> for itself.
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-8 max-w-xl">
                From corporate branding to personalized gifts, discover our wide range of professional printing services designed to elevate your brand.
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button 
                  onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })} 
                  className="btn btn-primary btn-lg px-8 rounded-full"
                >
                  Request a Quote
                </button>
                <button className="btn btn-outline border-slate-700 text-white hover:bg-slate-800 btn-lg px-8 rounded-full">
                  Best Sellers
                </button>
              </div>
            </div>

            <div className="hidden lg:block w-full max-w-md">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 pt-12">
                  <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2">
                    <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80" alt="Collection 1" className="w-full h-full object-cover opacity-60" />
                  </div>
                  <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2">
                    <img src="https://images.unsplash.com/photo-1586075010633-24701af6e47f?auto=format&fit=crop&w=400&q=80" alt="Collection 2" className="w-full h-full object-cover opacity-60" />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2">
                    <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" alt="Collection 3" className="w-full h-full object-cover opacity-60" />
                  </div>
                  <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden shadow-2xl transition-transform hover:-translate-y-2">
                    <img src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80" alt="Collection 4" className="w-full h-full object-cover opacity-60" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-100 py-2 sm:py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="breadcrumbs text-xs sm:text-sm overflow-x-auto no-scrollbar">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li>Categories</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-4">Browse by Industry</h2>
            <div className="h-1.5 w-20 bg-brand rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            {CATEGORIES.map((category, index) => (
              <div key={index} className="bg-white rounded-[24px] p-2 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className={`rounded-[20px] p-4 sm:p-6 lg:p-8 flex flex-col flex-1 min-h-[220px] sm:min-h-[300px] ${category.color}`}>
                  <h2 className="text-lg sm:text-2xl font-bold text-slate-900 tracking-tight leading-tight mb-2 sm:mb-3">
                    {category.title}
                  </h2>
                  <p className="text-slate-800 text-[10px] sm:text-sm font-medium leading-tight sm:leading-relaxed max-w-[95%]">
                    {category.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 sm:gap-2 mt-auto pt-4 sm:pt-8">
                    {category.links.slice(0, 4).map((link, i) => (
                      <span key={i} className={`px-2 py-1 sm:px-3 sm:py-1.5 rounded-full text-[8px] sm:text-[11px] lg:text-xs font-bold text-slate-800 tracking-wide ${category.pillColor}`}>
                        {link}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center px-3 sm:px-4 py-2 sm:py-4">
                  <span className="font-bold text-slate-900 text-xs sm:text-sm lg:text-base tracking-wide">Explore</span>
                  <Link
                    href={category.title === 'Apparel' ? '/products/apparel' : `/categories`}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors"
                  >
                    <Icon path={mdiArrowRight} size={0.6} className="text-slate-900 sm:hidden" />
                    <Icon path={mdiArrowRight} size={0.8} className="text-slate-900 hidden sm:block" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
