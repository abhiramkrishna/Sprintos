"use client";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "@mdi/react";
import { mdiChevronLeft, mdiChevronRight, mdiArrowRight } from "@mdi/js";

import Link from 'next/link';

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const BEST_SELLERS = [
  { id: 1, title: "Premium Cotton T-Shirt", image: "https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&w=400&q=80", category: "Apparel" },
  { id: 2, title: "Matte Business Cards", image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?auto=format&fit=crop&w=400&q=80", category: "Stationery" },
  { id: 3, title: "Vinyl Banners", image: "https://images.unsplash.com/photo-1562564055-71e051d33c19?auto=format&fit=crop&w=400&q=80", category: "Signage" },
  { id: 4, title: "Ceramic Mugs", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=400&q=80", category: "Drinkware" },
  { id: 5, title: "Die-Cut Stickers", image: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=400&q=80", category: "Packaging" },
  { id: 6, title: "Custom Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=400&q=80", category: "Apparel" },
  { id: 7, title: "Designing", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600", category: "Services" },
  { id: 8, title: "Canvas Prints", image: "https://images.unsplash.com/photo-1579762593175-20226054cad0?auto=format&fit=crop&w=400&q=80", category: "Photo Gifts" }
];

export default function BestSellers() {
  const container = useRef<HTMLElement>(null);
  
  useGSAP(() => {
    gsap.from(".best-seller-title", {
      opacity: 0, y: 40, duration: 0.6, ease: "power2.out",
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
    gsap.from(".slider-container", {
      opacity: 0, scale: 0.98, duration: 0.8, ease: "power2.out", delay: 0.2,
      scrollTrigger: { trigger: container.current, start: "top 85%", once: true }
    });
  }, { scope: container });

  // Chunk the 8 items into sets of 4 to form the Bento grid per slide
  const chunkedBestSellers = [];
  for (let i = 0; i < BEST_SELLERS.length; i += 4) { 
      chunkedBestSellers.push(BEST_SELLERS.slice(i, i + 4)); 
  }

  return (
    <section ref={container} className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 relative">

            <div className="best-seller-title text-center mb-12 md:mb-16">
                <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">Best Sellers</h2>
                <p className="text-slate-500 mt-4 text-base md:text-xl font-medium max-w-2xl mx-auto">
                    Our most loved and highest-rated prints, curated perfectly for your success.
                </p>
            </div>

            <div className="slider-container relative w-full max-w-[1200px] mx-auto group">
                {/* Custom Navigation Arrows */}
                <button className="bs-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center z-20 text-slate-900 lg:hover:text-brand lg:hover:scale-110 transition-all focus:outline-none xl:opacity-0 xl:-translate-x-12 group-hover:opacity-100 group-hover:-translate-x-8">
                    <Icon path={mdiChevronLeft} size={1.2} />
                </button>
                <button className="bs-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center z-20 text-slate-900 lg:hover:text-brand lg:hover:scale-110 transition-all focus:outline-none xl:opacity-0 xl:translate-x-12 group-hover:opacity-100 group-hover:translate-x-8">
                    <Icon path={mdiChevronRight} size={1.2} />
                </button>

                {/* Swiper Carousel */}
                <Swiper
                    modules={[Autoplay, Navigation]}
                    slidesPerView={1}
                    spaceBetween={40}
                    loop={true}
                    speed={800}
                    autoplay={{ delay: 6000, disableOnInteraction: false }}
                    navigation={{ nextEl: '.bs-next', prevEl: '.bs-prev' }}
                    className="px-2 py-4"
                >
                    {chunkedBestSellers.map((chunk, slideIndex) => (
                        <SwiperSlide key={slideIndex} className="cursor-grab pb-2">
                            {/* Bento Asymmetrical Grid Layout */}
                            <div className="grid grid-cols-2 grid-rows-3 gap-3 md:gap-5 lg:gap-6 h-[450px] sm:h-[600px] lg:h-[750px] w-full">
                                {chunk.map((item, index) => {
                                    // Mapped exactly to reference layout
                                    let gridClass = "";
                                    if (index === 0) gridClass = "col-start-1 row-start-1 row-span-2"; // Top Left (Tall)
                                    if (index === 1) gridClass = "col-start-1 row-start-3 row-span-1"; // Bottom Left (Short)
                                    if (index === 2) gridClass = "col-start-2 row-start-1 row-span-1"; // Top Right (Short)
                                    if (index === 3) gridClass = "col-start-2 row-start-2 row-span-2"; // Bottom Right (Tall)

                                    const itemHref = item.category === "Apparel" ? "/products/apparel" : "/categories";

                                    return (
                                        <Link 
                                          href={itemHref}
                                          key={item.id} 
                                          className={`relative group/card rounded-[24px] md:rounded-[32px] overflow-hidden shadow-sm lg:hover:shadow-2xl active:scale-[0.98] transition-all duration-500 ${gridClass}`}
                                        >
                                            <img 
                                              src={item.image} 
                                              alt={item.title} 
                                              loading="lazy"
                                              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 lg:group-hover/card:scale-105" 
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-60 lg:group-hover/card:opacity-80 transition-opacity duration-500" />

                                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 flex flex-col justify-end">
                                                <h3 className="text-white font-bold text-lg sm:text-xl lg:text-3xl drop-shadow-md transform translate-y-2 lg:group-hover/card:translate-y-0 transition-transform duration-500 line-clamp-2">
                                                    {item.title}
                                                </h3>

                                                <div className="h-0 opacity-0 lg:group-hover/card:h-12 lg:group-hover/card:opacity-100 lg:group-hover/card:mt-4 transition-all duration-500 overflow-hidden flex items-center gap-3">
                                                    <div className="bg-white text-slate-900 text-xs sm:text-sm font-bold px-4 sm:px-6 py-2.5 rounded-full shadow-sm lg:hover:bg-brand lg:hover:text-white transition-colors">
                                                        Shop Now
                                                    </div>
                                                    <span className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white lg:hover:bg-white lg:hover:text-brand transition-colors shrink-0">
                                                        <Icon path={mdiArrowRight} size={0.8} />
                                                    </span>
                                                </div>
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    </section>
  );
}
