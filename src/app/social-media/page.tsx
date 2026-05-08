"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function SocialMediaPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSmallSizeMediumTitles"
        background="fluid"
        cardStyle="glass-elevated"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
        <div id="nav" data-section="nav">
          <NavbarStyleCentered
            navItems={[
              { name: "Home", id: "/" },
              { name: "Portfolio", id: "/portfolio" },
              { name: "Pricing", id: "/pricing" },
              { name: "Services", id: "/services" },
              { name: "Products", id: "/products" },
              { name: "FAQ", id: "/faq" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="LARISSA PRO"
          />
        </div>

        <div className="min-h-screen py-20 px-8 flex items-center justify-center">
          <div className="max-w-2xl text-center">
            <h1 className="text-4xl font-bold mb-6">Our Social Media Presence</h1>
            <p className="text-lg opacity-80">
                Follow us on 
                <a href="https://www.instagram.com/larissa._production/" className="mx-1 underline text-primary">Instagram</a> 
                and 
                <a href="https://www.facebook.com/Larissaproduction" className="mx-1 underline text-primary">Facebook</a>
            </p>
          </div>
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            logoText="LARISSA PRO"
            columns={[
              { items: [{ label: "Instagram", href: "https://www.instagram.com/larissa._production/" }, { label: "Facebook", href: "https://www.facebook.com/Larissaproduction" }] },
              { items: [{ label: "Terms of Service", href: "#" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
