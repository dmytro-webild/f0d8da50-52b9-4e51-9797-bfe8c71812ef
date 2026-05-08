"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';

export default function ContactPage() {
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
              { name: "Social Media", id: "/social-media" },
              { name: "Contact", id: "/contact" },
            ]}
            brandName="LARISSA PRO"
          />
        </div>

        <div id="contact" data-section="contact">
          <ContactCenter
            tag="Contact"
            title="Get in Touch"
            description="We're here to help with any inquiries about our services."
            buttonText="Submit Inquiry"
            onSubmit={(data) => console.log("Form Submitted", data)}
            background={{ variant: "plain" }}
            useInvertedBackground={false}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoReveal
            logoText="LARISSA PRO"
            leftLink={{ text: "Privacy Policy", href: "#" }}
            rightLink={{ text: "Terms of Service", href: "#" }}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}