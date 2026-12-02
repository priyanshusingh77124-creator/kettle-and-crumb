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

export type Cafe = {
  name: string;
  tagline: string;
  description: string;
  hero: { headline: string; intro: string };
  about: { heading: string; paragraphs: string[] };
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
  gallery: GalleryImage[];
  demoNotice: string;
};

export const cafe: Cafe = {
  name: "Kettle & Crumb",
  tagline: "Chai, coffee and fresh bakes in Koregaon Park",
  description:
    "A small Pune café inspired by the city's old Irani cafés: cutting chai, bun maska, filter coffee and bakes from our own oven.",

  hero: {
    headline: "The kettle's on, the bun maska's warm.",
    intro:
      "Irani-café favourites and slow-brewed coffee, baked and poured fresh from 7 every morning.",
  },

  about: {
    heading: "An Irani café, brewed for now",
    paragraphs: [
      "Pune grew up on Irani cafés: marble-top tables, bentwood chairs and a cup of chai that cost less than the bus fare. We loved them enough to open our own, with the same unhurried welcome.",
      "Our buns are baked at 6am, our chai is boiled the long way with fresh ginger and cardamom, and our coffee beans come from estates in Chikmagalur. Stay as long as you like.",
    ],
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

  gallery: [],

  demoNotice:
    "Kettle & Crumb is a fictional café made for a portfolio demo. Contact details are placeholders.",
};
