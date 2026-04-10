// logo credits

// Asianet logo
// By TruxtVerified - The Walt Disney Company India, CC BY-SA 4.0, https://commons.wikimedia.org/w/index.php?curid=133429189

// Kairali logo
// By The logo may be obtained from Kairali TV., Fair use, https://en.wikipedia.org/w/index.php?curid=51091576

// UST
// By UST - Own work using: https://www.ust.com/, Public Domain, https://commons.wikimedia.org/w/index.php?curid=147492462
"use client";

import Image from "next/image";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface Client {
  id: number,
  name: string,
  logo?: string,
  color: string,
}

export default function ClientMarquee() {
  const CLIENTS: Client[] = [
    {
      id: 1,
      name: "Bank Of Baroda",
      logo: "/images/clients/bob.svg",
      color: "text-amber-600",
    },
    {
      id: 2,
      name: "SBI",
      logo: "/images/clients/sbi.svg",
      color: "text-blue-600",
    },
    {
      id: 3,
      name: "RBI",
      logo: "/images/clients/rbi_logo.svg",
      color: "text-blue-600",
    },
    {
      id: 4,
      name: "Infosys",
      logo: "/images/clients/infosys.svg",
      color: "text-blue-600",
    },
    {
      id: 5,
      name: "TCS",
      logo: "/images/clients/tcs.svg",
      color: "text-blue-600",
    },
    {
      id: 6,
      name: "UST",
      logo: "/images/clients/ust.svg",
      color: "text-blue-600",
    },
    {
      id: 7,
      name: "NIPM",
      color: "text-red-800",
    },

    { id: 14, name: "Mar Ivanious", color: "text-yellow-800" },
    {
      id: 8,
      name: "Asianet",
      logo: "/images/clients/asianet.svg",
      color: "text-red-800",
    },
    { id: 9, name: "Asian College of Engineering", color: "text-sky-950" },
    {
      id: 10,
      name: "Kerala Bank",
      logo: "/images/clients/kerala_bank.svg",
      color: "text-red-800",
    },
    { id: 11, name: "Shamy Catering", color: "text-lime-800" },
    {
      id: 12,
      name: "Kairali",
      logo: "/images/clients/kairali.svg",
      color: "text-orange-800",
    },
    { id: 13, name: "Flavour Asia", color: "text-fuchsia-800" },
    { id: 15, name: "Jacob's Caterers", color: "text-teal-800" },
  ];

  const container = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const animation = gsap.fromTo(
      container.current,
      {
        xPercent: 0,
        ease: "none"
      },
      {
        xPercent: -50,
        duration: 40,
        repeat: -1,
        ease: "none"
      },
    );

    container.current?.addEventListener("mouseover", () => animation.pause());
    container.current?.addEventListener("mouseleave", () => animation.resume());
  }, [container]);

  return (
    <section className="py-12 bg-white border-b border-slate-100 overflow-hidden relative">
      <h3 className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest text-center">
        Our happy customers
      </h3>

      <div ref={container} className="mt-20 w-max flex flex-nowrap gap-12 pr-12">
        <Marquee clients={CLIENTS} />
        <Marquee clients={CLIENTS} aria-hidden={true} />
      </div>
    </section>
  );
}

function Marquee({ clients }: { clients: Client[] }) {
  return (
    <ul className="flex-none flex items-center flex-nowrap gap-12">
      {clients.map((client) => (
        <li key={client.id} className="flex-none">
          {client.logo ? (
            <div className="h-24 w-24 relative">
              <Image src={client.logo} fill alt={client.name} />
            </div>
          ) : (
            <span className={`${client.color} uppercase text-3xl font-bold`}>{client.name}</span>
          )}
        </li>
      ))}
    </ul>
  );
}
