"use client";
import { useState, useMemo, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BUSINESS_NEEDS = [
  { id: 1, title: "Startups", image: "https://img.freepik.com/free-photo/startup-business-progress-strategy-enterprise_53876-127927.jpg?semt=ais_hybrid&w=740&q=80", shape: "sunny" },
  { id: 2, title: "Retail & E-commerce", image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80", shape: "clover" },
  { id: 3, title: "Events & Exhibitions", image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80", shape: "cookie" },
  { id: 4, title: "Corporate Offices", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&q=80", shape: "square" }
];

function ShapeCard({ item }: { item: { id: number, title: string, image: string, shape: string } }) {
  const [isHovered, setIsHovered] = useState(false);

  const path = useMemo(() => {
    const type = isHovered ? 'circle' : item.shape;
    let p = "";
    for (let i = 0; i < 360; i += 3) {
      const rad = (i * Math.PI) / 180;
      let r = 50;

      if (type === 'sunny') {
        r = 45 + 5 * Math.cos(8 * rad);
      } else if (type === 'clover') {
        r = 42 + 8 * Math.cos(4 * rad);
      } else if (type === 'cookie') {
        r = 47 + 3 * Math.cos(12 * rad);
      } else if (type === 'square') {
        const cos = Math.abs(Math.cos(rad));
        const sin = Math.abs(Math.sin(rad));
        r = 48 / Math.pow(Math.pow(cos, 5) + Math.pow(sin, 5), 1 / 5);
      } else if (type === 'circle') {
        r = 48;
      }

      const x = 50 + r * Math.sin(rad);
      const y = 50 - r * Math.cos(rad);

      if (i === 0) p += `M ${x.toFixed(3)} ${y.toFixed(3)} `;
      else p += `L ${x.toFixed(3)} ${y.toFixed(3)} `;
    }
    return p + "Z";
  }, [isHovered, item.shape]);

  return (
    <a 
      href="#"
      className="business-card flex flex-col items-center group cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-brand rounded-3xl p-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
      aria-label={`Shop for ${item.title}`}
    >
      <svg viewBox="0 0 100 100"
        className="w-full max-w-[240px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.1)] group-hover:drop-shadow-[0_20px_35px_rgba(45,158,216,0.25)] transition-all duration-500 transform group-hover:-translate-y-3"
        preserveAspectRatio="xMidYMid meet" style={{ overflow: 'visible' }}>
        <defs>
          <pattern id={`img-pattern-${item.id}`} patternUnits="userSpaceOnUse" width="100" height="100">
            <image href={item.image} x="0" y="0" width="100" height="100" preserveAspectRatio="xMidYMid slice"
              style={{
                transition: 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)',
                transformOrigin: '50px 50px', 
                transform: isHovered ? 'scale(1.15)' : 'scale(1)'
              }} />
          </pattern>
        </defs>
        <path d={path} fill={`url(#img-pattern-${item.id})`} style={{
          transition: 'd 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
        }} />
      </svg>
      <div className="mt-8 text-center px-4">
        <h3 className="text-xl md:text-2xl font-bold text-slate-900 group-hover:text-brand transition-colors">
          {item.title}
        </h3>
      </div>
    </a>
  );
}

export default function ShopByBusinessNeeds() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    gsap.from(".business-title", {
      opacity: 0, y: 40, duration: 0.6, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
    gsap.from(".business-card", {
      opacity: 0, y: 40, duration: 0.6, stagger: 0.1, ease: "power2.out", delay: 0.2,
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-24 bg-white relative">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12">
        <div className="business-title text-center mb-16">
          <span className="text-brand font-bold tracking-widest uppercase text-xs mb-3 block">Solutions</span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">Shop By Business Needs</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">
          {BUSINESS_NEEDS.map((item) => (
            <ShapeCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
