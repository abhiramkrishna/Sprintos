/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Logo from "./ui/Logo";
import Icon from '@mdi/react';
import { mdiMagnify, mdiPhone, mdiCartOutline, mdiArrowRight, mdiMenu, mdiClose } from '@mdi/js';

const CATEGORY_NAMES = [
  "All Products", "Apparel", "Photo Gifts", "Stationery", "Packaging",
  "Signage", "Corporate Gifts", "Drinkware"
];

const MEGA_MENU_DATA: Record<string, { title: string; links: string[] }[]> = {
  "Apparel": [
    { title: "T-Shirts", links: [
      "Men’s T-Shirts",
      "Polyester T-shirts",
      "Premium Men's Cotton T-Shirts",
      "Women's T-Shirts",
      "Full Sleeves T-Shirts",
      "Basic Polyester T-shirts - Colours",
      "Kid's T-shirts",
      "Men's Polo T-Shirts",
      "Premium Polo T-Shirts"
    ] },
    { title: "Hoodies and Sweatshirts", links: ["Custom Hoodies and Jackets"] },
    { title: "Jersey", links: [
      "Sports Jersey",
      "Custom Polo Jerseys",
      "Fan Jersey",
      "Personalised Branded Track Suits"
    ] },
  ],
  "Photo Gifts": [
    { title: "Wall Art", links: ["Canvas Prints", "Metal Prints", "Acrylic"] },
    { title: "Books & Calendars", links: ["Photo Books", "Wall Calendars"] },
  ],
  "Stationery": [
    { title: "Business Cards", links: ["Standard", "Premium", "Square", "Foil"] },
    { title: "Marketing", links: ["Flyers", "Postcards", "Brochures"] },
  ],
  "Packaging": [
    { title: "Boxes", links: ["Mailer Boxes", "Product Boxes", "Shipping"] },
    { title: "Labels", links: ["Roll Labels", "Sheet Stickers"] },
  ],
  "Signage": [
    { title: "Banners", links: ["Vinyl Banners", "Retractable"] },
    { title: "Signs", links: ["Yard Signs", "Aluminum Signs"] },
  ],
  "Corporate Gifts": [
    { title: "Tech", links: ["Power Banks", "USB Drives", "Speakers"] },
    { title: "Office", links: ["Pens", "Notebooks", "Padfolios"] },
  ],
  "Drinkware": [
    { title: "Mugs", links: ["Ceramic Mugs", "Travel Mugs"] },
    { title: "Bottles", links: ["Water Bottles", "Insulated"] },
  ]
};

const PROMO_IMAGES: Record<string, string> = {
  "Apparel": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80",
  "Photo Gifts": "https://images.unsplash.com/photo-1513519245088-0e12902e35a6?auto=format&fit=crop&w=400&q=80",
  "Stationery": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=400&q=80",
  "Drinkware": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=400&q=80",
  "Corporate Gifts": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=400&q=80",
  "Packaging": "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80",
  "Signage": "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=400&q=80",
  "default": "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=400&q=80"
};

// Dynamically build "All Products" safely
const FULL_MENU_DATA: Record<string, { title: string; links: string[] }[]> = {
  ...MEGA_MENU_DATA,
  "All Products": Object.keys(MEGA_MENU_DATA).map(key => ({
    title: key,
    links: MEGA_MENU_DATA[key].map(section => section.title)
  }))
};

export default function Header({ children }: { children?: React.ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  // Close menus when route changes
  useEffect(() => {
    setActiveDropdown(null);
    closeDrawer();
  }, [pathname]);

  const closeDrawer = () => {
    const drawer = document.getElementById('mobile-menu-drawer') as HTMLInputElement | null;
    if (drawer) drawer.checked = false;
    
    // Also collapse all menu accordions
    const details = document.querySelectorAll('.drawer-side details');
    details.forEach(detail => detail.removeAttribute('open'));
  };

  return (
    <div className="drawer z-50">
      <input id="mobile-menu-drawer" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        <header className="sticky top-0 pt-6 pb-2 z-50 bg-white shadow-sm flex flex-col gap-y-6">
          {/* Top Bar (Logo, Search, Icons) */}
          <div className="w-[90%] max-w-7xl mx-auto flex justify-between">
            <Link href="/" className="flex items-center gap-2 cursor-pointer z-20">
              <Logo />
              <span className="hidden md:block text-2xl font-black tracking-normal text-slate-900">Printos</span>
            </Link>

            <div className="hidden lg:flex flex-1 max-w-xl mx-8 relative z-20">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, materials, and more..."
                className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm font-medium px-5 py-2.5 rounded-full outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-all"
              />
              <button aria-label="Search" className="absolute right-3 top-1/2 -translate-y-1/2 text-brand hover:scale-110 transition-transform">
                <Icon path={mdiMagnify} size={1} className="text-xl" />
              </button>
            </div>

            <div className="flex items-center gap-4 lg:gap-6 z-20">
              <Link href="/about" className="text-sm font-semibold text-slate-700 hover:text-brand transition-colors hidden md:block">
                About Us
              </Link>
              <button onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-primary">
                Contact us
              </button>

              <label htmlFor="mobile-menu-drawer" className="lg:hidden btn btn-ghost hover:bg-transparent text-slate-700 -mr-2">
                <Icon path={mdiMenu} size={1.2} />
              </label>
            </div>
          </div>

          {/* Bottom Bar (Categories Horizontal Navigation) */}
          <div className="bg-white relative z-20 hidden lg:block border-b border-gray-100">
            <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
              <nav className="flex justify-center space-x-8">
                {CATEGORY_NAMES.map(cat => (
                  <div 
                    key={cat} 
                    className={`dropdown static ${activeDropdown === cat ? 'dropdown-open' : ''}`}
                    onMouseEnter={() => setActiveDropdown(cat)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <Link
                      href={cat === "All Products" ? "/categories" : cat === "Apparel" ? "/products/apparel" : "/categories"}
                      onClick={() => setActiveDropdown(null)}
                      className="py-3 text-[13px] font-semibold tracking-wide border-b-2 transition-all border-transparent text-slate-700 hover:border-brand hover:text-brand cursor-pointer"
                    >
                      {cat}
                    </Link>

                    {FULL_MENU_DATA[cat] && (
                      <div
                        tabIndex={0}
                        className="dropdown-content absolute left-0 right-0 w-full bg-white shadow-mega-menu z-[100] cursor-default border-b border-slate-200"
                        style={{ top: '100%' }}
                      >
                        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-10">
                          <div className={`flex flex-wrap ${cat === "All Products" ? 'justify-between' : 'justify-center gap-20 lg:gap-32'} items-start w-full px-4 lg:px-12`}>
                            {FULL_MENU_DATA[cat].map((col, idx) => (
                              <div key={idx} className="flex flex-col space-y-4">
                                <h4 className="font-bold text-slate-900 border-b border-slate-100 pb-2 text-sm">{col.title}</h4>
                                <ul className="space-y-3">
                                  {col.links.map((link, j) => {
                                    const itemHref = cat === 'Apparel' ? '/products/apparel' : `/categories`;
                                    return (
                                      <li key={j}>
                                        <Link 
                                          href={itemHref} 
                                          onClick={() => setActiveDropdown(null)}
                                          className="text-slate-600 hover:text-brand text-sm transition-colors block focus:ring-2 focus:ring-brand/50 rounded-sm"
                                        >
                                          {link}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}

                            {/* Promo Graphic for Sub-menus */}
                            {cat !== "All Products" && (
                              <div className="hidden lg:flex flex-col w-[280px] h-[320px] bg-brand-light rounded-xl overflow-hidden relative self-stretch">
                                <img
                                  src={PROMO_IMAGES[cat] || PROMO_IMAGES.default}
                                  alt="Promo"
                                  className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-50"
                                />
                                <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                                  <span className="bg-brand text-white text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded w-fit mb-2">Offer</span>
                                  <h5 className="font-bold text-slate-900 text-lg mb-2">20% Off {cat}</h5>
                                  <Link href="/categories" onClick={() => setActiveDropdown(null)} className="text-brand font-semibold text-sm hover:underline flex items-center">
                                    Shop Sale <Icon path={mdiArrowRight} size={0.8} className="ml-1 text-base" />
                                  </Link>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        </header>

        {/* Page Content */}
        {children}
      </div>

      {/* Mobile Drawer Side */}
      <div className="drawer-side z-[100]">
        <label htmlFor="mobile-menu-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
        <div className="menu p-0 w-80 min-h-full bg-white text-slate-800 flex flex-col">
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Logo />
              <span className="text-2xl font-black tracking-normal text-slate-900">Printos</span>
            </div>
            <label htmlFor="mobile-menu-drawer" aria-label="close sidebar" className="btn btn-ghost btn-square btn-sm text-slate-500 hover:text-slate-800">
              <Icon path={mdiClose} size={1} />
            </label>
          </div>
          <ul className="menu w-full p-4 gap-1 overflow-y-auto">
            <li className="mb-2">
              <Link href="/about" onClick={closeDrawer} className="font-semibold text-sm py-3 text-slate-800 focus:bg-slate-100">About Us</Link>
            </li>
            {CATEGORY_NAMES.map(cat => (
              <li key={cat}>
                {cat === "All Products" ? (
                  <Link href="/categories" onClick={closeDrawer} className="font-semibold text-sm focus:bg-slate-100">{cat}</Link>
                ) : FULL_MENU_DATA[cat] && FULL_MENU_DATA[cat].length > 0 ? (
                  <details className="group">
                    <summary className="font-semibold text-sm focus:bg-slate-100">{cat}</summary>
                    <ul>
                      {FULL_MENU_DATA[cat].map((section, idx) => (
                        <li key={idx}>
                          <details>
                            <summary className="font-medium text-[13px] text-slate-600 focus:bg-slate-100">{section.title}</summary>
                            <ul>
                              {section.links.map((link, j) => {
                                const itemHref = cat === 'Apparel' ? '/products/apparel' : `/categories`;
                                return (
                                  <li key={j}>
                                    <Link href={itemHref} onClick={closeDrawer} className="text-slate-500 hover:text-brand focus:text-brand text-[13px] focus:bg-slate-50 block w-full">
                                      {link}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </details>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link href={`/categories`} onClick={closeDrawer} className="font-semibold text-sm focus:bg-slate-100 block w-full">{cat}</Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
