/**
 * ALL editable café content lives in this file.
 * Change names, prices, hours or contact details here; components read from it.
 * Kettle & Crumb is a fictional café made for a portfolio demo.
 * Phone and WhatsApp numbers are placeholders.
 */

export type MenuItem = {
  name: string;
  description?: string;
  /** Price in rupees, whole number. Shown as ₹ automatically. */
  price: number;
  veg: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  items: MenuItem[];
};

export type OpeningHours = {
  days: string;
  open: string;
  close: string;
};

export type GalleryImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type NavLink = { label: string; href: string };

export type Cafe = {
  name: string;
  tagline: string;
  description: string;
  nav: NavLink[];
  hero: { headline: string; intro: string; menuCta: string; orderCta: string };
  about: { heading: string; paragraphs: string[]; facts: { value: string; label: string }[] };
  menuSection: { heading: string; intro: string; note: string; vegLabel: string; nonVegLabel: string };
  menu: MenuCategory[];
  hours: OpeningHours[];
  location: {
    line1: string;
    line2: string;
    city: string;
    pincode: string;
    landmark: string;
    mapUrl: string;
  };
  contact: {
    phone: string;
    whatsapp: string;
    whatsappMessage: string;
    email: string;
    instagram: string;
  };
  visit: { heading: string; hoursHeading: string; findHeading: string; directionsLabel: string };
  gallery: GalleryImage[];
  galleryHeading: string;
  orderButton: { short: string; long: string };
  footer: { note: string; credits: string; instagramLabel: string; demoLabel: string };
  demoNotice: string;
};

export const cafe: Cafe = {
  name: "Kettle & Crumb",
  tagline: "Chai, coffee and fresh bakes in Koregaon Park",
  description:
    "A small Pune café inspired by the city's old Irani cafés: cutting chai, bun maska, filter coffee and bakes from our own oven.",

  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Our story", href: "#about" },
    { label: "Visit", href: "#visit" },
  ],

  hero: {
    headline: "The kettle's on, the bun maska's warm.",
    intro:
      "Irani-café favourites and slow-brewed coffee, baked and poured fresh from 7 every morning.",
    menuCta: "See the menu",
    orderCta: "Order on WhatsApp",
  },

  about: {
    heading: "An Irani café, brewed for now",
    paragraphs: [
      "Pune grew up on Irani cafés: marble-top tables, bentwood chairs and a cup of chai that cost less than the bus fare. We loved them enough to open our own, with the same unhurried welcome.",
      "Our buns are baked at 6am, our chai is boiled the long way with fresh ginger and cardamom, and our coffee beans come from estates in Chikmagalur. Stay as long as you like.",
    ],
    facts: [
      { value: "6 am", label: "Buns out of the oven" },
      { value: "12 min", label: "Every pot of chai, boiled slow" },
      { value: "₹30", label: "Cutting chai, the way it should be" },
    ],
  },

  menuSection: {
    heading: "On the board today",
    intro: "Everything is made in our kitchen. Ask us what came out of the oven last.",
    note: "Prices include GST. Tell us about allergies and we'll help you choose.",
    vegLabel: "Vegetarian",
    nonVegLabel: "Non-vegetarian",
  },

  menu: [
    {
      id: "chai-coffee",
      title: "Chai & coffee",
      items: [
        { name: "Cutting chai", description: "Ginger, cardamom, boiled the slow way", price: 30, veg: true },
        { name: "Irani chai", description: "Thick, sweet, with a layer of malai", price: 45, veg: true },
        { name: "South Indian filter coffee", description: "Chikmagalur beans, chicory, frothed", price: 70, veg: true },
        { name: "Cold brew", description: "Steeped 18 hours, served over ice", price: 160, veg: true },
        { name: "Masala lemonade", description: "Fresh lime, black salt, jeera", price: 90, veg: true },
      ],
    },
    {
      id: "bakes",
      title: "From the oven",
      items: [
        { name: "Bun maska", description: "Soft milk bun, thick butter", price: 60, veg: true },
        { name: "Brun maska", description: "Crusty brun, butter, dunk it in chai", price: 65, veg: true },
        { name: "Mawa cake", description: "Cardamom and milk-solid sponge", price: 80, veg: true },
        { name: "Shrewsbury biscuits", description: "Buttery, crumbly, box of six", price: 120, veg: true },
        { name: "Nankhatai", description: "Ghee shortbread with pistachio", price: 50, veg: true },
      ],
    },
    {
      id: "plates",
      title: "Plates",
      items: [
        { name: "Akuri on toast", description: "Parsi-style spiced scrambled eggs", price: 190, veg: false },
        { name: "Keema pav", description: "Minced mutton, two buttered pav", price: 260, veg: false },
        { name: "Vada pav, our way", description: "Brioche pav, garlic chutney, fried chilli", price: 110, veg: true },
        { name: "Chilli cheese toast", description: "Amul cheese, green chilli, coriander", price: 150, veg: true },
        { name: "Paneer bhurji sandwich", description: "Grilled, with mint mayo", price: 180, veg: true },
      ],
    },
  ],

  hours: [
    { days: "Monday to Friday", open: "7:30 am", close: "10:00 pm" },
    { days: "Saturday and Sunday", open: "7:00 am", close: "11:00 pm" },
  ],

  location: {
    line1: "Shop 4, Lane 6",
    line2: "Koregaon Park",
    city: "Pune",
    pincode: "411001",
    landmark: "Near the Lane 6 bus stop",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune",
  },

  contact: {
    phone: "+91 98765 43210",
    whatsapp: "+91 98765 43210",
    whatsappMessage: "Hi Kettle & Crumb! I'd like to place an order:",
    email: "hello@kettleandcrumb.example",
    instagram: "https://instagram.com/",
  },

  visit: {
    heading: "Come and sit a while",
    hoursHeading: "Opening hours",
    findHeading: "Find us",
    directionsLabel: "Get directions",
  },

  gallery: [],
  galleryHeading: "Inside the café",

  orderButton: { short: "Order", long: "Order on WhatsApp" },

  footer: {
    note: "Chai, coffee and fresh bakes, every day of the week.",
    credits: "Photos from Unsplash.",
    instagramLabel: "Instagram",
    demoLabel: "Demo site.",
  },

  demoNotice:
    "Kettle & Crumb is a fictional café made for a portfolio demo. Contact details are placeholders.",
};
