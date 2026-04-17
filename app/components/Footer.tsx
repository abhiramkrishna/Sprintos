import Logo from "./ui/Logo";
import Icon from "@mdi/react";
import {
  mdiWhatsapp,
  mdiInstagram,
  mdiEmailOutline,
  mdiLinkedin,
} from "@mdi/js";

export default function Footer() {
  const SOCIAL_LINKS = [
    {
      name: "WhatsApp",
      href: "https://api.whatsapp.com/send/?phone=918139810721&text&type=phone_number&app_absent=0",
      icon: mdiWhatsapp,
      hoverBg: "hover:bg-green-500",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/printostvm?igsh=MTNvYWw0cmozMzk4Mw%3D%3D",
      icon: mdiInstagram,
      hoverBg: "hover:bg-pink-500",
    },
    {
      name: "Email",
      href: "mailto:printostvm@gmail.com",
      icon: mdiEmailOutline,
      hoverBg: "hover:bg-red-500",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/printos-tvm-51a09626b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      icon: mdiLinkedin,
      hoverBg: "hover:bg-blue-800",
    },
  ];

  return (
    <footer className="pt-10 pb-16 bg-base-300 text-base-content" id="footer">
      <div className="w-9/10 max-w-7xl mx-auto grid gap-8 sm:grid-rows-3 sm:grid-cols-1 sm:gap-8 md:grid-rows-2 md:grid-cols-2 lg:grid-rows-1 lg:grid-rows-1 lg:grid-cols-3">
        <div className="md:row-start-1 md:row-end-2 md:col-start-1 md:col-end-2 lg:col-start-1 lg:col-end-2">
          <div className="flex gap-2 items-center">
            <Logo className="w-9 h-9" />
            <h4 className="text-2xl font-bold">Printos</h4>
          </div>
          <p className="mt-4">
            Elevating brands with premium quality printing. Fast, reliable, and
            spectacular. Experience the art of tangibility.
          </p>
        </div>

        <div className="md:row-start-2 md:col-start-1 md:col-end-2 lg:row-start-1 lg:col-start-3 lg:col-end-4">
          <h4 className="text-2xl font-bold">For enquiries</h4>

          <form className="mt-4">
            <label className="block">
              <span className="block">Email: *</span>
              <input required className="input mt-2 bg-base-200" type="email" />
            </label>

            <label className="block mt-4">
              <span className="block">Message: *</span>
              <textarea required className="textarea mt-2 bg-base-200"></textarea>
            </label>

            <button className="btn btn-secondary mt-2">Send</button>
          </form>
        </div>

        <div className="md:row-start-1 md:row-end-3 md:col-start-2 lg:col-start-2 lg:col-end-3">
          <h4 className="text-2xl font-bold">Visit Us</h4>
          <address className="mt-4">
            <p>ANNAS ARCADE, ground floor</p>
            <p> near Samsung Service Centre/Barbeque Space</p>
            <p>Spencer Junction, MG Road, Palayam</p>
            <p>Thiruvananthapuram, Kerala 695034</p>
            <p className="mt-4 font-bold">
              <a href="tel:+918139810621" className="link">Ph: 8139810621</a>,{" "}
              <a href="tel:+9104714525909" className="link">0471 4525909</a>
            </p>
          </address>
        </div>
      </div>

      <aside className="mt-6 text-center font-medium leading-relaxed">
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved by Printos
        </p>
      </aside>
    </footer>
  );
}
