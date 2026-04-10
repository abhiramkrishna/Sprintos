/* eslint-disable @next/next/no-img-element */
import React from 'react';
import Icon from '@mdi/react';
import { mdiArrowRight, mdiLayersOutline, mdiTshirtVOutline, mdiCameraOutline, mdiNotebookOutline, mdiPackageVariantClosed, mdiMonitorCellphone, mdiGiftOutline, mdiCupOutline } from '@mdi/js';
import Link from 'next/link';

const CATEGORIES = [
  {
    title: "Apparel",
    description: "Custom t-shirts, hoodies, and professional workwear tailored for your brand.",
    icon: mdiTshirtVOutline,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    color: "bg-blue-500",
    links: ["Short Sleeve", "Long Sleeve", "V-Neck", "Performance", "Hoodies", "Jackets"]
  },
  {
    title: "Photo Gifts",
    description: "Preserve your most cherished memories with high-quality custom photo prints and gifts.",
    icon: mdiCameraOutline,
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80",
    color: "bg-pink-500",
    links: ["Canvas Prints", "Metal Prints", "Acrylic", "Photo Books", "Wall Calendars"]
  },
  {
    title: "Stationery",
    description: "Professional business cards, flyers, and marketing materials that make an impact.",
    icon: mdiNotebookOutline,
    image: "https://images.unsplash.com/photo-1586075010633-24701af6e47f?auto=format&fit=crop&w=800&q=80",
    color: "bg-indigo-500",
    links: ["Business Cards", "Flyers", "Postcards", "Brochures", "Letterheads"]
  },
  {
    title: "Packaging",
    description: "Custom boxes, labels, and shipping materials designed to protect and impress.",
    icon: mdiPackageVariantClosed,
    image: "https://images.unsplash.com/photo-15a20330a-d38b-4e7a-9742-87859b32cb32?auto=format&fit=crop&w=800&q=80",
    color: "bg-orange-500",
    links: ["Mailer Boxes", "Product Boxes", "Shipping Boxes", "Roll Labels", "Sheet Stickers"]
  },
  {
    title: "Signage",
    description: "Bold banners, yard signs, and aluminum displays for maximum visibility.",
    icon: mdiLayersOutline,
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80",
    color: "bg-emerald-500",
    links: ["Vinyl Banners", "Retractable Banners", "Yard Signs", "Aluminum Signs"]
  },
  {
    title: "Corporate Gifts",
    description: "Premium branded merchandise for employees, clients, and partners.",
    icon: mdiGiftOutline,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80",
    color: "bg-amber-500",
    links: ["Power Banks", "USB Drives", "Speakers", "Pens", "Notebooks", "Padfolios"]
  },
  {
    title: "Drinkware",
    description: "Customized mugs, water bottles, and tumblers for home or office.",
    icon: mdiCupOutline,
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
    color: "bg-cyan-500",
    links: ["Ceramic Mugs", "Travel Mugs", "Water Bottles", "Insulated Bottles"]
  },
  {
    title: "Technology",
    description: "Branded tech accessories and electronic gifts for the modern workplace.",
    icon: mdiMonitorCellphone,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
    color: "bg-slate-700",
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
                <button className="btn btn-primary btn-lg px-8 rounded-full">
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
      <div className="bg-slate-50 border-b border-slate-100 py-4 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="breadcrumbs text-sm">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {CATEGORIES.map((category, index) => (
              <div key={index} className="card bg-base-100 shadow-md border border-base-200 hover:shadow-xl transition-all duration-300">
                <figure className="px-6 pt-6">
                  <div className="relative w-full aspect-video overflow-hidden rounded-xl">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover" />
                  </div>
                </figure>
                <div className="card-body items-center text-center p-6">
                  <h2 className="card-title text-2xl font-bold text-base-content">{category.title}</h2>
                  <p className="text-base-content/70 text-sm line-clamp-2 mb-2">{category.description}</p>

                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {category.links.slice(0, 3).map((link, i) => (
                      <span key={i} className="badge badge-ghost text-[10px] font-semibold">{link}</span>
                    ))}
                  </div>

                  <div className="card-actions w-full mt-2">
                    <Link
                      href={category.title === 'Apparel' ? '/products/apparel' : '#'}
                      className="btn btn-primary btn-block rounded-lg shadow-sm"
                    >
                      View Catalog
                      <Icon path={mdiArrowRight} size={0.6} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
