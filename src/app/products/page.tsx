"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCatalog from '@/components/ecommerce/productCatalog/ProductCatalog';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';

export default function ProductsPage() {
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

        <div id="products" data-section="products" className="pt-20">
          <ProductCatalog 
            layout="page"
            products={[
              { id: "1", name: "Cinematic Wedding Preset Pack", price: "€49", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DOi8K7KLodvNlpy7oYZwTRzymq/uploaded-1778160081384-88zfh2iq.jpg?_wi=1", rating: 5 },
              { id: "2", name: "Professional Color Grading LUTs", price: "€89", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DOi8K7KLodvNlpy7oYZwTRzymq/uploaded-1778162498894-gntztsrg.webp", rating: 5 }
            ]}
          />
        </div>

        <div id="footer" data-section="footer">
          <FooterLogoEmphasis
            logoText="LARISSA PRO"
            columns={[
              { items: [{ label: "Instagram", href: "https://www.instagram.com/larissa._production/" }, { label: "Facebook", href: "https://www.facebook.com/Larissaproduction" }] },
              { items: [{ label: "Contact", href: "tel:0618887508" }] }
            ]}
          />
        </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
