"use client";
import { useState, useMemo, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Link from 'next/link';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const POPULAR_CATEGORIES = [
  { id: 1, title: "Apparel", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80" },
  { id: 2, title: "Stationery", image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&w=800&q=80" },
  { id: 3, title: "Packaging", image: "https://tse1.mm.bing.net/th/id/OIP.9fwp9I5SuEEiUUVpdC6g0wHaEY?rs=1&pid=ImgDetMain&o=7&rm=3" },
  { id: 4, title: "Signage", image: "https://festoonsigns.com/wp-content/uploads/2023/06/Hospital-Signage.jpg" }
];

function CategoryMorphCard({ cat, index }: { cat: { id: number, title: string, image: string }, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const shapes = ['blob', 'triangle', 'star', 'hexagon'];
  const baseShape = shapes[index % 4];

  const path = useMemo(() => {
    const type = isHovered ? 'squircle' : baseShape;
    let p = "";
    for (let i = 0; i < 360; i += 3) {
      const rad = (i * Math.PI) / 180;
      let r = 50;
      if (type === 'blob') {
        r = 43 + 4 * Math.cos(3 * rad) + 3 * Math.sin(2 * rad);
      } else if (type === 'triangle') {
        r = 42 + 6 * Math.cos(3 * rad);
      } else if (type === 'star') {
        r = 43 + 6 * Math.cos(5 * rad);
      } else if (type === 'hexagon') {
        r = 45 + 3 * Math.cos(6 * rad);
      } else if (type === 'squircle') {
        const cos = Math.abs(Math.cos(rad));
        const sin = Math.abs(Math.sin(rad));
        r = 48 / Math.pow(Math.pow(cos, 5) + Math.pow(sin, 5), 1 / 5);
      }
      const x = 50 + r * Math.sin(rad);
      const y = 50 - r * Math.cos(rad);
      if (i === 0) p += `M ${x.toFixed(3)} ${y.toFixed(3)} `;
      else p += `L ${x.toFixed(3)} ${y.toFixed(3)} `;
    }
    return p + "Z";
  }, [isHovered, baseShape]);

  return (
    <Link 
      href={cat.title === "Apparel" ? "/products/apparel" : "/categories"}
      className="category-card group cursor-pointer flex flex-col items-center focus:outline-none focus-visible:ring-4 focus-visible:ring-brand rounded-3xl p-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={`Explore ${cat.title} category`}
    >
      <svg viewBox="0 0 100 100"
        className="w-full max-w-[260px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.1)] group-hover:drop-shadow-[0_20px_35px_rgba(45,158,216,0.25)] transition-all duration-500 transform group-hover:-translate-y-3"
        preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
        <defs>
          <pattern id={`cat-pattern-${cat.id}`} patternUnits="userSpaceOnUse" width="100" height="100">
            <image href={cat.image} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"
              style={{
                transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                transformOrigin: '50px 50px',
                transform: isHovered ? 'scale(1.15)' : 'scale(1)'
              }} />
          </pattern>
        </defs>
        <path d={path} fill={`url(#cat-pattern-${cat.id})`} style={{ transition: 'd 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }} />
      </svg>
      <h4 className="mt-8 text-2xl font-bold text-slate-900 text-center group-hover:text-brand transition-colors">
        {cat.title}
      </h4>
    </Link>
  );
}

export default function PopularCategories() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    gsap.from(".category-title", {
      opacity: 0, y: 40, duration: 0.6, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
    gsap.from(".category-card", {
      opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: "power2.out", delay: 0.2,
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24 bg-slate-50 relative">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="category-title text-center mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Explore</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Popular Categories</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          {POPULAR_CATEGORIES.map((cat, index) => (
            <CategoryMorphCard key={cat.id} cat={cat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
