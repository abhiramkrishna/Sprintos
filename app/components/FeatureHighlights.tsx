"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from '@mdi/react';
import { mdiShieldCheck, mdiLightbulbOn, mdiHandshake, mdiShield } from '@mdi/js';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}


export default function FeatureHighlights() {
  const FEATURES = [
    { id: 1, title: "Quality", desc: "Every order, regardless of size, receives the same precision and care.", icon: mdiShieldCheck },
    { id: 2, title: "Reliability", desc: "We respect deadlines. When we commit, we deliver.", icon: mdiShield },
    { id: 3, title: "Innovation", desc: "We stay current with design trends and technology so our clients always receive fresh, relevant work.", icon: mdiLightbulbOn },
    { id: 4, title: "Professionalism", desc: "From first enquiry to final delivery, every interaction is handled with clarity and respect.", icon: mdiHandshake }
  ];

  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".feature-card", {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: container.current,
        start: "top 85%",
        once: true
      }
    });
  }, { scope: container });

  return (
    <section ref={container} className="py-16 bg-base-100 border-b border-slate-100">
      <div className="w-9/10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feat) => (
            <div
              key={feat.id}
              className="feature-card flex flex-col items-center text-center p-6 rounded-2xl"
            >
              <div className="w-16 h-16 bg-brand-light text-brand rounded-full flex items-center justify-center mb-4">
                <Icon path={feat.icon} size={1.5} className="text-secondary" />
              </div>
              <h4 className="text-lg font-bold text-secondary mb-2">{feat.title}</h4>
              <p className="text-sm font-medium text-base-content">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
