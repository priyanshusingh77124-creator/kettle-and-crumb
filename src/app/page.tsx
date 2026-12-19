import { About } from "@/components/About";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { HireStrip } from "@/components/HireStrip";
import { PreviewFor } from "@/components/PreviewFor";
import { MenuBoard } from "@/components/MenuBoard";
import { Navbar } from "@/components/Navbar";
import { OrderButton } from "@/components/OrderButton";
import { Visit } from "@/components/Visit";
import { cafe } from "@/data/cafe";

/** Structured data so search engines can show hours, address and menu link. */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: cafe.name,
  description: cafe.description,
  servesCuisine: ["Indian", "Irani café", "Bakery"],
  priceRange: "₹",
  telephone: cafe.contact.phone,
  email: cafe.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${cafe.location.line1}, ${cafe.location.line2}`,
    addressLocality: cafe.location.city,
    addressRegion: cafe.location.region,
    postalCode: cafe.location.pincode,
    addressCountry: "IN",
  },
  openingHoursSpecification: cafe.hours.map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: h.days.map(
      (d) => ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][d],
    ),
    opens: h.open,
    closes: h.close,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-chai px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        {cafe.skipLink}
      </a>
      <PreviewFor copy={cafe.preview} />
      <HireStrip />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero />
        <MenuBoard />
        <About />
        <Gallery />
        <Visit />
      </main>
      <Footer />
      <OrderButton />
    </>
  );
}
