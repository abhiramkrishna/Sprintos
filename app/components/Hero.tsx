"use client";

import { useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from 'embla-carousel-autoplay'
import Image from "next/image";
import gsap from 'gsap';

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

export default function Hero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay()]);

  useEffect(() => {
    if (!emblaApi) return
    emblaApi.plugins().autoplay?.play();

    const onScroll = () => {
      const scrollProgress = emblaApi.scrollProgress();
      const scrollSnapList = emblaApi.scrollSnapList();

      emblaApi.slideNodes().forEach((slideNode, index) => {
        // 2. Calculate the distance from center
        let diff = scrollSnapList[index] - scrollProgress;

        // 3. THE "LOOP FIX" (The Feynman Part)
        // If the distance is more than 0.5, it means the card should wrap
        if (diff > 0.5) diff -= 1;
        if (diff < -0.5) diff += 1;

        // 4. THE CURVE (GSAP)
        // Now that 'diff' is a small number (e.g. 0.1, -0.2)
        // we use it to drive our visual "Stamp" look.

        gsap.set(slideNode, {
          rotation: diff * 50,      // Tilts the card based on distance
          y: Math.abs(diff) * 80,   // Pushes it down (The Curve!)
          scale: 1 - Math.abs(diff) * 0.2, // Shrinks it slightly
          zIndex: Math.round(100 - Math.abs(diff) * 100), // Keeps center card on top
          duration: 10,
        });
      });
    }

    emblaApi.on("scroll", onScroll)

    return () => emblaApi.off("scroll", onScroll)
  }, [emblaApi])

  return (
    <section>
      <div className="embla">
        <div className="embla__viewport overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex touch-pan-y touch-pinch-zoom">
            {HERO_CARDS.map(card =>
              <div className="embla__slide relative w-60 h-60 flex-none min-w-0" key={card.id}>
                <Image
                  src={card.image}
                  fill
                  alt={card.label}
                />
              </div>
            )}
          </div>
        </div>

        <button className="embla__prev btn btn-primary" onClick={() => emblaApi.scrollPrev()}>Prev</button>
        <button className="embla__next btn btn-primary" onClick={() => emblaApi.scrollNext()}>next</button>
      </div>
    </section>
  )
}

