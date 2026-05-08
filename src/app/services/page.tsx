"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function ServicesPage() {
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

        <div id="services" data-section="services" className="pt-20">
          <FeatureCardOne
            animationType="depth-3d"
            textboxLayout="split-actions"
            gridVariant="uniform-all-items-equal"
            useInvertedBackground={false}
            features={[
              { title: "Wedding Photography", description: "Authentic and elegant capture of your most sacred moments.", imageSrc: "http://img.b2bpic.net/free-photo/bride-looks-somewhere-background-is-groom_1153-5978.jpg?_wi=1" },
              { title: "Wedding Films", description: "Cinematic storytelling films that preserve your legacy.", imageSrc: "http://img.b2bpic.net/free-photo/young-japanese-men-portrait-urban-location_23-2149122888.jpg?_wi=1" },
              { title: "Commercial Ads", description: "High-impact visual strategy for modern brands.", imageSrc: "http://img.b2bpic.net/free-photo/busy-female-european-student-working-with-computer-drinking-coffee_197531-4956.jpg?_wi=1" },
              { title: "Brand Shoots", description: "Elevating your identity through luxury photography.", imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-posing-outdoors_23-2150204407.jpg?_wi=1" },
              { title: "Event Coverage", description: "Professional coverage of exclusive corporate and social events.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-drag-man-putting-makeup_23-2149218631.jpg?_wi=1" },
              { title: "Drone Filming", description: "Stunning aerial perspectives for dynamic storytelling.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DOi8K7KLodvNlpy7oYZwTRzymq/uploaded-1778162498894-gntztsrg.webp?_wi=1" },
            ]}
            title="Our Expertise"
            description="Comprehensive creative media solutions tailored for the sophisticated client."
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            logoText="LARISSA PRO"
            columns={[
              { items: [{ label: "Privacy Policy", href: "#" }] },
              { items: [{ label: "Terms of Service", href: "#" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
