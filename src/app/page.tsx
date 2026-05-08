"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardOne from '@/components/sections/feature/FeatureCardOne';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroOverlay from '@/components/sections/hero/HeroOverlay';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import PricingCardFive from '@/components/sections/pricing/PricingCardFive';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import { Award, Camera, Film, Star, MessageCircle } from "lucide-react";

export default function LandingPage() {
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
        { name: "Home", id: "hero" },
        { name: "Portfolio", id: "portfolio" },
        { name: "Pricing", id: "pricing" },
        { name: "Services", id: "services" },
        { name: "Products", id: "/products" },
        { name: "FAQ", id: "faq" },
        { name: "Contact", id: "contact" },
      ]}
      brandName="LARISSA PRO"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlay
      title="Elevate Your Legacy with Cinematic Storytelling"
      description="Crafting premium cinematic visuals and photography for luxury brands and modern couples."
      buttons={[
        { text: "Explore Our Cinematic Work", href: "#portfolio" },
        { text: "Book Your Session", href: "#contact" },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DOi8K7KLodvNlpy7oYZwTRzymq/uploaded-1778160081384-88zfh2iq.jpg?_wi=2"
      imageAlt="Cinematic production montage"
      showBlur={true}
      textPosition="bottom"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
    <SocialProofOne 
      title="Trusted by Modern Brands & Couples"
      names={["Beeldkrakers", "ThsisVDO", "Sony", "Adobe", "Diamas clinic"]}
      useInvertedBackground={false}
      description="Collaborating with world-class industry leaders."
      textboxLayout="default"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="The Art of Cinematic Storytelling"
      description={[
        "We believe every moment has a unique soul waiting to be captured through the lens. Our team combines cinematic precision with a creative touch to elevate your brand or special occasion.",        "Specializing in high-end photography and videography, we transform ordinary visuals into extraordinary stories, ensuring a premium experience from start to finish."
      ]}
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardFive
        animationType="blur-reveal"
        textboxLayout="split"
        useInvertedBackground={true}
        title="Premium Cinematic Production"
        description="Exquisite cinematic storytelling with a refined, luxury aesthetic featuring glassmorphism and gold accents."
        plans={[
          { id: "p1", tag: "Wedding", price: "€700", period: "Fixed Price", description: "Indoor Hall Wedding Package", featuresTitle: "Package Details", features: ["Cinematic Event Coverage", "Professional Color Grading", "Digital Gallery"], button: { text: "Select Package" } },
          { id: "p2", tag: "Wedding", price: "€1,250", period: "Fixed Price", description: "Full Cinematic Wedding Package", featuresTitle: "Package Details", features: ["Full Cinematic Coverage", "Drone Cinematic Footage", "Extended Highlights Reel"], button: { text: "Select Package" } },
          { id: "p3", tag: "Commercial", price: "€600", period: "Per Video", description: "Single Social Media Video", featuresTitle: "Package Details", features: ["Custom Short-form Edit", "Strategic Brand Messaging", "Priority Delivery"], button: { text: "Select Package" } },
          { id: "p4", tag: "Commercial", price: "€2,800", period: "Monthly", description: "Monthly Subscription Package", featuresTitle: "Package Details", features: ["Consistent Content Creation", "Video Marketing Strategy", "Unlimited Revisions"], button: { text: "Select Package" } }
        ]}
      />
  </div>

  <div id="services" data-section="services">
      <FeatureCardOne
      animationType="depth-3d"
      textboxLayout="split-actions"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      features={[
        { title: "Wedding Photography", description: "Authentic and elegant capture of your most sacred moments.", imageSrc: "http://img.b2bpic.net/free-photo/bride-looks-somewhere-background-is-groom_1153-5978.jpg?_wi=2" },
        { title: "Wedding Films", description: "Cinematic storytelling films that preserve your legacy.", imageSrc: "http://img.b2bpic.net/free-photo/young-japanese-men-portrait-urban-location_23-2149122888.jpg?_wi=2" },
        { title: "Commercial Ads", description: "High-impact visual strategy for modern brands.", imageSrc: "http://img.b2bpic.net/free-photo/busy-female-european-student-working-with-computer-drinking-coffee_197531-4956.jpg?_wi=2" },
        { title: "Brand Shoots", description: "Elevating your identity through luxury photography.", imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-posing-outdoors_23-2150204407.jpg?_wi=2" },
        { title: "Event Coverage", description: "Professional coverage of exclusive corporate and social events.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-drag-man-putting-makeup_23-2149218631.jpg?_wi=2" },
        { title: "Drone Filming", description: "Stunning aerial perspectives for dynamic storytelling.", imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3DOi8K7KLodvNlpy7oYZwTRzymq/uploaded-1778162498894-gntztsrg.webp?_wi=2" },
      ]}
      title="Our Expertise"
      description="Comprehensive creative media solutions tailored for the sophisticated client."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="blur-reveal"
      textboxLayout="split-description"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        { id: "p1", brand: "Studio", name: "Luxury Wedding Photography", price: "Featured", rating: 5, reviewCount: "120", imageSrc: "http://img.b2bpic.net/free-photo/bride-groom-having-fun-old-town_1153-6523.jpg" },
        { id: "p2", brand: "Studio", name: "Commercial Brand Campaign", price: "Featured", rating: 5, reviewCount: "85", imageSrc: "http://img.b2bpic.net/free-photo/front-view-frankenstein-with-stroller_23-2149636489.jpg" },
        { id: "p3", brand: "Studio", name: "Aerial Event Drone", price: "Featured", rating: 5, reviewCount: "92", imageSrc: "http://img.b2bpic.net/free-photo/aerial-shot-sea-with-small-kayak-visible-distance_181624-4953.jpg" },
        { id: "p4", brand: "Studio", name: "Editorial Portraiture", price: "Featured", rating: 5, reviewCount: "67", imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-posing-studio_23-2149417587.jpg" },
        { id: "p5", brand: "Studio", name: "Social Media Reels", price: "Featured", rating: 5, reviewCount: "210", imageSrc: "http://img.b2bpic.net/free-vector/flat-black-friday-social-media-post-template_23-2149104066.jpg" },
        { id: "p6", brand: "Studio", name: "Live Event Experience", price: "Featured", rating: 5, reviewCount: "78", imageSrc: "http://img.b2bpic.net/free-photo/close-up-people-celebrating-birthday-work_23-2149295584.jpg" },
      ]}
      title="Selected Work"
      description="A glimpse into our cinematic world."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="blur-reveal"
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        { id: "t1", name: "Sarah & Julian", handle: "Luxury Wedding", testimonial: "The cinematic film they produced is breathtaking. It's truly a piece of art that we will cherish forever.", imageSrc: "http://img.b2bpic.net/free-photo/portrait-adult-businesswoman-smiling_23-2148452640.jpg" },
        { id: "t2", name: "Marcus Thorne", handle: "Brand Director", testimonial: "An incredible eye for detail. They redefined our commercial presence with top-tier production quality.", imageSrc: "http://img.b2bpic.net/free-photo/smiling-middle-aged-attractive-woman-showing-thumb-up-outdoors_1262-12526.jpg" },
        { id: "t3", name: "Elena Ross", handle: "Event Manager", testimonial: "Seamless execution and breathtaking results. They captured the event mood perfectly.", imageSrc: "http://img.b2bpic.net/free-photo/front-view-female-journalist-taking-interview_23-2149032408.jpg" },
        { id: "t4", name: "James & Clara", handle: "Wedding Film", testimonial: "We couldn't have asked for a more professional and artistic team. Simply stunning cinematography.", imageSrc: "http://img.b2bpic.net/free-photo/hand-drawn-movie-script-close-up_23-2149066350.jpg" },
        { id: "t5", name: "Tech Corp", handle: "Brand Shoot", testimonial: "The best decision for our rebranding campaign. Their storytelling approach is unmatched.", imageSrc: "http://img.b2bpic.net/free-photo/register-enquiry-online-web-page-concept_53876-124778.jpg" },
      ]}
      title="Client Experiences"
      description="What our premium clients have to say about working with us."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardThree
      animationType="depth-3d"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        { id: "m1", icon: Award, title: "Projects Completed", value: "500+" },
        { id: "m2", icon: Star, title: "Happy Clients", value: "300+" },
        { id: "m3", icon: Film, title: "Hours Filmed", value: "2k+" },
        { id: "m4", icon: Camera, title: "Photos Delivered", value: "50k+" },
      ]}
      title="Impact in Numbers"
      description="Proven results for high-end clients."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
        faqsAnimation="slide-up"
        textboxLayout="default"
        useInvertedBackground={false}
        title="Frequently Asked Questions"
        description="Common inquiries about our production process and services."
        faqs={[
          { id: "q1", title: "How do I book a session?", content: "Simply fill out the inquiry form at our contact page with your project details and preferred dates." },
          { id: "q2", title: "What is the turnaround time?", content: "Typically, photography edits are ready within 14 days, and films within 30 days." },
          { id: "q3", title: "Do you travel for shoots?", content: "Absolutely. We specialize in destination weddings." },
          { id: "q4", title: "What is included in the package?", content: "Every package includes files, an online gallery, and editing." }
        ]}
      />
  </div>

  <div id="contact" data-section="contact">
    <ContactSplitForm
        title="Let's Craft Your Story"
        description="Reach out to us directly for personalized luxury production inquiries."
        inputs={[
            { name: "name", type: "text", placeholder: "Your Name" },
            { name: "email", type: "email", placeholder: "Email Address" }
        ]}
        textarea={{ name: "message", placeholder: "Tell us about your vision..." }}
        useInvertedBackground={true}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
        logoText="LARISSA PRO"
        columns={[
          { title: "Connect", items: [{ label: "Instagram", href: "#" }, { label: "TikTok", href: "#" }, { label: "YouTube", href: "#" }, { label: "Facebook", href: "#" }] },
          { title: "Contact", items: [{ label: "hello@larissapro.com", href: "mailto:hello@larissapro.com" }, { label: "+1 (555) 012-3456", href: "tel:+15550123456" }] }
        ]}
    />
  </div>

  {/* Luxury Floating WhatsApp */}
  <a
    href="https://wa.me/15550123456?text=Hello%2C%20I%20would%20like%20to%20inquire%20about%20your%20cinematic%20services."
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl transition-all duration-300 hover:scale-110 hover:shadow-emerald-500/30"
    aria-label="Contact us on WhatsApp"
  >
    <MessageCircle className="h-8 w-8" />
  </a>
      </ReactLenis>
    </ThemeProvider>
  );
}