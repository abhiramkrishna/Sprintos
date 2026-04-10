import { Open_Sans } from "next/font/google";
import Footer from "./components/Footer";
import Header from "./components/Header";

import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={openSans.className} data-theme="light">
      <head></head>
      <body
        className={`${openSans.variable} font-sans overflow-x-hidden antialiased min-h-screen flex flex-col`}
        data-theme="printos-light"
      >
        <Header>{children}</Header>
        <Footer />
      </body>
    </html>
  );
}
