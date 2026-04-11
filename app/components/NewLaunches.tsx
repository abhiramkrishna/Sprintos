/* eslint-disable @next/next/no-img-element */
"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Link from 'next/link';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const NEW_LAUNCHES = [
  { id: 1, title: "Eco-Friendly Mailers", image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&w=400&q=80", category: "Packaging" },
  { id: 2, title: "Holographic Stickers", image: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=400&q=80", category: "Stationery" },
  { id: 3, title: "Embroidered Caps", image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80", category: "Apparel" },
  { id: 4, title: "Metallic Business Cards", image: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&w=400&q=80", category: "Stationery" },
  { id: 5, title: "Custom Water Bottles", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80", category: "Drinkware" }
];

export default function NewLaunches() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    gsap.from(".launch-title", {
      opacity: 0, y: 40, duration: 0.6, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
    gsap.from(".launch-card", {
      opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
    gsap.from(".launch-banner", {
      opacity: 0, scale: 0.95, duration: 0.6, delay: 0.5, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <h2 className="launch-title text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-12">
          New Launches
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {NEW_LAUNCHES.map((item) => (
            <Link 
              href={item.category === "Apparel" ? "/products/apparel" : "/categories"}
              key={item.id} 
              className="launch-card flex items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            >
              <div className="w-24 h-24 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="ml-4 flex-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand mb-1 block">New</span>
                <h4 className="font-bold text-slate-900 group-hover:text-brand transition-colors line-clamp-2">{item.title}</h4>
              </div>
            </Link>
          ))}
          
          {/* Promotional Banner (6th Item) */}
          <div className="launch-banner col-span-1 md:col-span-2 lg:col-span-1 bg-brand rounded-2xl p-8 flex flex-col justify-center relative overflow-hidden text-white shadow-elegant hover:shadow-elegant-hover transition-shadow">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full"></div>
            <div className="relative z-10">
              <h4 className="text-2xl font-extrabold mb-2">Summer Sale!</h4>
              <p className="text-brand-light mb-6 font-medium">Get up to 30% off on all new arrivals this week.</p>
              <button className="bg-white text-brand font-bold py-2.5 px-6 rounded-full shadow-sm hover:shadow-md hover:scale-105 transition-all w-fit">
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
