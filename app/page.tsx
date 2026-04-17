import ClientMarquee from "./components/ClientMarquee";
import Hero from "./components/Hero";
import ShopByBusinessNeeds from "./components/ShopByBusinessNeeds";
import PopularCategories from "./components/PopularCategories";
import NewLaunches from "./components/NewLaunches";
import BestSellers from "./components/BestSellers";
import CustomerTestimonials from "./components/CustomerTestimonials";
import FeatureHighlights from "./components/FeatureHighlights";
import Logo from "./components/ui/Logo"
import Icon from "@mdi/react";
import {
  mdiClose,
  mdiFaceAgent,
  mdiWhatsapp,
  mdiInstagram,
  mdiPhone,
  mdiEmailOutline,
  mdiLinkedin,
} from "@mdi/js";




export default function Home() {
  return (
    <main className="flex-1 w-full bg-white relative z-0">
      <Hero />
      <ClientMarquee />
      <ShopByBusinessNeeds />
      <PopularCategories />
      <NewLaunches />
      <BestSellers />
      <CustomerTestimonials />
      <FeatureHighlights />
      <FloatingSocialMediaLinks />
    </main>
  );
}

function FloatingSocialMediaLinks() {
  const SOCIAL_LINKS = [
    {
      name: "Phone",
      href: "tel:+918139810621",
      icon: mdiPhone,
      bgColor: "bg-yellow-500",
    },
    {
      name: "WhatsApp",
      href: "https://api.whatsapp.com/send/?phone=918139810721&text&type=phone_number&app_absent=0",
      icon: mdiWhatsapp,
      bgColor: "bg-green-500",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/printostvm?igsh=MTNvYWw0cmozMzk4Mw%3D%3D",
      icon: mdiInstagram,
      bgColor: "bg-pink-500",
    },
    {
      name: "Email",
      href: "mailto:printostvm@gmail.com",
      icon: mdiEmailOutline,
      bgColor: "bg-red-500",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/printos-tvm-51a09626b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: mdiLinkedin,
      bgColor: "bg-blue-800",
    },
  ];

  return <div className="fab fab-flower bottom-16 right-10">
    {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
    <div tabIndex={0} role="button" className="btn btn-circle btn-primary btn-xl text-base-100">
      <Icon path={mdiFaceAgent} size={1.2} aria-label="Reach out to us on" />
    </div>


    {/* close button should not be focusable so it can close the FAB when clicked. It's just a visual placeholder */}
    <div className="fab-close">
      <span className="btn btn-circle btn-xl btn-secondary">
        <Icon path={mdiClose} size={1.2} aria-label="Close" />
      </span>
    </div>

    {/* buttons that show up when FAB is open */}
    {SOCIAL_LINKS.map(social =>
      <a key={social.name} href={social.href} className={`btn btn-circle btn-xl ${social.bgColor} text-white`} aria-label={social.name}>
        <Icon path={social.icon} size={1.2} />
      </a>
    )}
  </div>
}
