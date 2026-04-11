"use client";

import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  KeyboardEvent,
} from "react";
import Link from 'next/link';
import Icon from "@mdi/react";
import { mdiArrowRight } from "@mdi/js";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import InteractiveBackground from "./InteractiveBackground";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const HERO_CARDS = [
  {
    id: 0,
    label: "Apparel",
    color: "#2D9ED8",
    bg: "#e8f5fd",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 1,
    label: "Photo Gifts",
    color: "#f97316",
    bg: "#fff3e8",
    image:
      "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    label: "Stationery",
    color: "#8b5cf6",
    bg: "#f3eeff",
    image:
      "https://images.unsplash.com/photo-1518082049942-62a4e31b18d3?q=80&w=1168&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    label: "All Products",
    color: "#2D9ED8",
    bg: "#e8f5fd",
    image:
      "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    label: "Packaging",
    color: "#10b981",
    bg: "#e6faf4",
    image:
      "https://images.unsplash.com/photo-1616205255812-c07c8102cc02?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    label: "Signage",
    color: "#ef4444",
    bg: "#fef0f0",
    image:
      "https://images.unsplash.com/photo-1544059799-1e84c415f2d6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    label: "Corporate Gifts",
    color: "#f59e0b",
    bg: "#fffbeb",
    image:
      "https://plus.unsplash.com/premium_photo-1661501724795-585275270f09?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

const StampCard = ({
  card,
  isActive,
  offset,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  card: (typeof HERO_CARDS)[0];
  isActive: boolean;
  offset: number;
  onClick: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) => {
  const scallops = 14;
  const r = 6;
  const w = 200,
    h = 240;

  const cardRef = useRef<HTMLDivElement>(null);

  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < scallops; i++)
      pts.push(`${(i / scallops) * w + w / (scallops * 2)},${r}`);
    const sideScallops = Math.round(scallops * (h / w));
    for (let i = 0; i < sideScallops; i++)
      pts.push(`${w - r},${(i / sideScallops) * h + h / (sideScallops * 2)}`);
    for (let i = scallops - 1; i >= 0; i--)
      pts.push(`${(i / scallops) * w + w / (scallops * 2)},${h - r}`);
    for (let i = sideScallops - 1; i >= 0; i--)
      pts.push(`${r},${(i / sideScallops) * h + h / (sideScallops * 2)}`);
    return pts;
  }, [scallops, r, w, h]);

  const scale = isActive ? 1 : Math.max(0, 0.72 - Math.abs(offset) * 0.04);
  const rotation = isActive ? 0 : offset * 14;
  const tx = isActive ? 0 : offset * 230;
  const z = isActive ? 10 : 5 - Math.abs(offset);
  const opacity = isActive ? 1 : Math.max(0, 0.85 - Math.abs(offset) * 0.15);
  // -50% to perfectly center vertically, plus a little shift up for the active card
  const ty = isActive ? "-58%" : "-52%";

  useGSAP(() => {
    // We animate dynamically to new offsets when the state changes
    gsap.to(cardRef.current, {
      xPercent: -50,
      x: tx,
      yPercent: isActive ? -58 : -52,
      y: 0,
      rotation: rotation,
      scale: scale,
      zIndex: z,
      opacity: opacity,
      duration: 0.6,
      ease: "back.out(1.1)",
      overwrite: "auto",
    });
  }, [tx, isActive, rotation, scale, z, opacity]);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Select ${card.label}`}
      aria-current={isActive ? "true" : "false"}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute left-1/2 top-1/2 w-[240px] h-[288px] origin-bottom focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand rounded-[14px] ${isActive ? "cursor-default" : "cursor-pointer"}`}
      style={{ opacity: 0 }} // Start hidden to prevent flash
    >
      {/* Postage stamp SVG border */}
      <svg
        viewBox={`0 0 ${w} ${h}`}
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
      >
        <defs>
          <filter
            id={`stamp-shadow-${card.id}`}
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy={isActive ? 14 : 6}
              stdDeviation={isActive ? 22 : 10}
              floodColor={card.color}
              floodOpacity={isActive ? 0.28 : 0.12}
            />
          </filter>
        </defs>
        <path
          d={
            `M ${r} ${r} ` +
            points
              .map((p) => {
                const [px, py] = p.split(",").map(Number);
                return `L ${px} ${py}`;
              })
              .join(" ") +
            " Z"
          }
          fill={card.bg}
          stroke={card.color}
          strokeWidth="1.5"
          strokeDasharray={`${r * 2} ${r * 1.2}`}
          filter={`url(#stamp-shadow-${card.id})`}
          strokeLinejoin="round"
        />
      </svg>

      {/* Card inner content */}
      <div className="relative z-10 w-full h-full">
        <div
          className="relative m-[14px] rounded-[14px] h-[190px] flex items-center justify-center overflow-hidden shadow-sm"
          style={{ background: card.color }}
        >
          {card.id === 3 ? (
            <div className="w-full h-full grid grid-cols-2 grid-rows-2 gap-[2px] p-[2px] bg-white/20 pointer-events-none transition-transform duration-700 hover:scale-105">
              <img
                src={HERO_CARDS[0].image}
                alt="Apparel"
                className="w-full h-full object-cover rounded-tl-[12px]"
                draggable={false}
              />
              <img
                src={HERO_CARDS[2].image}
                alt="Stationery"
                className="w-full h-full object-cover rounded-tr-[12px]"
                draggable={false}
              />
              <img
                src={HERO_CARDS[4].image}
                alt="Packaging"
                className="w-full h-full object-cover rounded-bl-[12px]"
                draggable={false}
              />
              <img
                src={HERO_CARDS[6].image}
                alt="Corporate Gifts"
                className="w-full h-full object-cover rounded-br-[12px]"
                draggable={false}
              />
            </div>
          ) : (
            <img
              src={card.image}
              alt={card.label}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 pointer-events-none"
              draggable={false}
            />
          )}
        </div>

        <div
          className="text-center py-1.5 font-extrabold text-[15px] tracking-tight"
          style={{ color: card.color }}
        >
          {card.label}
        </div>
      </div>
    </div>
  );
};

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(3);
  const autoRef = useRef<NodeJS.Timeout | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const dragStart = useRef<number | null>(null);

  const startAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
    autoRef.current = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_CARDS.length);
    }, 4000);
  };

  const stopAuto = () => {
    if (autoRef.current) clearInterval(autoRef.current);
  };

  useEffect(() => {
    startAuto();
    return () => {
      if (autoRef.current) clearInterval(autoRef.current);
    };
  }, []);

  const handleCardClick = (idx: number) => {
    setActiveIdx(idx);
    startAuto();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStart.current = e.clientX;
    if (autoRef.current) clearInterval(autoRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const diff = e.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(diff) > 40) {
      setActiveIdx((prev) => {
        const next =
          diff < 0
            ? (prev + 1) % HERO_CARDS.length
            : (prev - 1 + HERO_CARDS.length) % HERO_CARDS.length;
        return next;
      });
    }
    startAuto();
  };

  useGSAP(
    () => {
      gsap.from(".hero-text", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });
    },
    { scope: sectionRef },
  );

  const visibleCards = useMemo(() => {
    return HERO_CARDS.map((card, i) => {
      const offset = i - activeIdx;
      const wrap = HERO_CARDS.length;
      const norm =
        ((((offset + Math.floor(wrap / 2)) % wrap) + wrap) % wrap) -
        Math.floor(wrap / 2);
      return { card, i, offset: norm };
    });
  }, [activeIdx]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex flex-col items-center overflow-hidden z-0 pt-10 md:pt-16 pb-12 md:pb-16"
      style={{
        background:
          "linear-gradient(160deg, #f0f8ff 0%, #fafafa 50%, #fff8f0 100%)",
      }}
    >
      <InteractiveBackground />

      {/* Hero text */}
      <div className="text-center px-6 relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold">
          Elevate Yourself With
          <br aria-hidden="true" />
          <span className="text-primary">Printos</span>
        </h1>
      </div>

      {/* Card Carousel */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative w-full h-[320px] md:h-[360px] mt-6 md:mt-10 flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-pan-y"
        role="region"
        aria-label="Product Category Carousel"
        tabIndex={-1}
      >
        {visibleCards.map(({ card, i, offset }) => (
          <StampCard
            key={card.id}
            card={card}
            isActive={i === activeIdx}
            offset={offset}
            onClick={() => handleCardClick(i)}
            onMouseEnter={stopAuto}
            onMouseLeave={startAuto}
          />
        ))}
      </div>

      {/* Dot Indicators */}
      <div
        className="flex gap-2.5 mt-4 md:mt-6 relative z-10"
        role="tablist"
        aria-label="Carousel pagination"
      >
        {HERO_CARDS.map((c, i) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={i === activeIdx}
            aria-label={`Go to ${c.label}`}
            onClick={() => handleCardClick(i)}
            className="h-2 rounded-full border-0 cursor-pointer p-0 transition-all duration-400 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand"
            style={{
              width: i === activeIdx ? "28px" : "8px",
              background:
                i === activeIdx ? HERO_CARDS[activeIdx].color : "#cbd5e1",
            }}
          />
        ))}
      </div>

      {/* Active card CTA */}
      <div className="mt-6 md:mt-8 relative z-10 flex flex-col items-center gap-[14px]">
        <Link
          href={HERO_CARDS[activeIdx]?.label === "All Products" ? "/categories" : HERO_CARDS[activeIdx]?.label === "Apparel" ? "/products/apparel" : "/categories"}
          aria-label={`Shop ${HERO_CARDS[activeIdx]?.label}`}
          className="inline-flex items-center gap-2 text-white font-bold text-[15px] px-8 py-3.5 rounded-full transition-all duration-300 tracking-tight no-underline focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 focus-visible:ring-brand hover:-translate-y-1 hover:scale-105"
          style={{
            background: HERO_CARDS[activeIdx]?.color || "#2D9ED8",
            boxShadow: `0 12px 30px -8px ${HERO_CARDS[activeIdx]?.color || "#2D9ED8"}66`,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow = `0 18px 40px -8px ${HERO_CARDS[activeIdx]?.color || "#2D9ED8"}80`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = `0 12px 30px -8px ${HERO_CARDS[activeIdx]?.color || "#2D9ED8"}66`;
          }}
        >
          Shop {HERO_CARDS[activeIdx]?.label}
          <Icon
            path={mdiArrowRight}
            size={1}
            className="text-xl"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
