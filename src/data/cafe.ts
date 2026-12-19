/**
 * ALL editable café content lives in this file.
 * Change names, prices, hours, photos or contact details here; components read from it.
 * Kettle & Crumb is a fictional café made for a portfolio demo.
 * Phone and WhatsApp numbers are placeholders.
 */
import type { StaticImageData } from "next/image";
import type { PreviewCopy } from "@/components/PreviewFor";
import buns from "../../public/images/buns.jpg";
import cafeInterior from "../../public/images/cafe-interior.jpg";
import chaiMarble from "../../public/images/chai-marble.jpg";
import chaiPour from "../../public/images/chai-pour.jpg";
import chairLamp from "../../public/images/chair-lamp.jpg";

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
  /** Shown on the page, e.g. "Monday to Friday" */
  label: string;
  /** Days these hours apply to: 0 = Sunday, 1 = Monday … 6 = Saturday */
  days: number[];
  /** 24-hour "HH:MM", café's local time (India) */
  open: string;
  close: string;
};

export type Photo = {
  src: StaticImageData;
  alt: string;
  caption?: string;
};

export type PhotoCredit = { photographer: string; url: string };

export type NavLink = { label: string; href: string };

export type Cafe = {
  name: string;
  tagline: string;
  description: string;
  skipLink: string;
  nav: NavLink[];
  hero: { headline: string; intro: string; menuCta: string; orderCta: string; photo: Photo };
  openStatus: { openUntil: string; closedOpensAt: string; closedOpensDay: string; tomorrow: string };
  about: { heading: string; paragraphs: string[]; photo: Photo };
  menuSection: {
    heading: string;
    intro: string;
    note: string;
    vegLabel: string;
    nonVegLabel: string;
    tabsLabel: string;
  };
  menu: MenuCategory[];
  gallery: { heading: string; intro: string; photos: Photo[] };
  hours: OpeningHours[];
  timeZone: string;
  location: {
    line1: string;
    line2: string;
    city: string;
    region: string;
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
  orderButton: { short: string; long: string };
  footer: { note: string; creditsIntro: string; instagramLabel: string; demoLabel: string };
  photoCredits: PhotoCredit[];
  newTab: string;
  preview: PreviewCopy;
  demoNotice: string;
  /** "Want a site like this?" strip. Stays hidden until `href` is set. */
  hireStrip: { message: string; linkLabel: string; href: string; dismissLabel: string };
};

export const cafe: Cafe = {
  name: "Kettle & Crumb",
  tagline: "Chai, coffee and fresh bakes in Koregaon Park",
  description:
    "A small Pune café inspired by the city’s old Irani cafés: cutting chai, bun maska, filter coffee and bakes from our own oven.",
  skipLink: "Skip to content",

  nav: [
    { label: "Menu", href: "#menu" },
    { label: "Our story", href: "#about" },
    { label: "Inside", href: "#gallery" },
    { label: "Visit", href: "#visit" },
  ],

  hero: {
    headline: "The kettle’s on, the bun maska’s warm.",
    intro:
      "Irani-café favourites and slow-brewed coffee, baked and poured fresh from 7 every morning.",
    menuCta: "See the menu",
    orderCta: "Order on WhatsApp",
    photo: {
      src: chaiPour,
      alt: "Chai being poured from a pan through a brass strainer into a steaming kettle",
    },
  },

  // {time} and {day} are filled in automatically
  openStatus: {
    openUntil: "Open now, until {time}",
    closedOpensAt: "Closed now, opens at {time}",
    closedOpensDay: "Closed now, opens {day} at {time}",
    tomorrow: "tomorrow",
  },

  about: {
    heading: "An Irani café, brewed for now",
    paragraphs: [
      "Pune grew up on Irani cafés: marble-top tables, bentwood chairs and a cup of chai that cost less than the bus fare. We loved them enough to open our own, with the same unhurried welcome.",
      "Our buns are baked at 6am, our chai is boiled the long way with fresh ginger and cardamom, and our coffee beans come from estates in Chikmagalur. Stay as long as you like.",
    ],
    photo: {
      src: buns,
      alt: "A tray of golden, freshly baked milk buns",
      caption: "Out of the oven at 6, every morning.",
    },
  },

  menuSection: {
    heading: "On the board today",
    intro: "Everything is made in our kitchen. Ask us what came out of the oven last.",
    note: "Prices include GST. Tell us about allergies and we’ll help you choose.",
    vegLabel: "Vegetarian",
    nonVegLabel: "Non-vegetarian",
    tabsLabel: "Menu sections",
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

  gallery: {
    heading: "Inside the café",
    intro: "Checkered floors, marble tables and a corner for every kind of afternoon.",
    photos: [
      {
        src: cafeInterior,
        alt: "Café dining room with a checkered floor, wooden tables and tall windows",
        caption: "The front room, where the morning light comes in.",
      },
      {
        src: chaiMarble,
        alt: "A glass of milky masala chai on a marble table beside fresh ginger",
        caption: "Cutting chai, with the ginger that goes into it.",
      },
      {
        src: chairLamp,
        alt: "A wooden chair beside a marble-top table with a small table lamp",
        caption: "The quiet corner by the lamp.",
      },
    ],
  },

  hours: [
    { label: "Monday to Friday", days: [1, 2, 3, 4, 5], open: "07:30", close: "22:00" },
    { label: "Saturday and Sunday", days: [0, 6], open: "07:00", close: "23:00" },
  ],
  timeZone: "Asia/Kolkata",

  location: {
    line1: "Shop 4, Lane 6",
    line2: "Koregaon Park",
    city: "Pune",
    region: "Maharashtra",
    pincode: "411001",
    landmark: "Near the Lane 6 bus stop",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Koregaon+Park+Pune",
  },

  contact: {
    phone: "+91 12345 67890",
    // Empty in this demo, so nobody real gets messaged: WhatsApp asks who to send it to
    whatsapp: "",
    whatsappMessage: "Hi Kettle & Crumb! I’d like to place an order:",
    email: "hello@kettleandcrumb.example",
    instagram: "https://instagram.com/",
  },

  visit: {
    heading: "Come and sit a while",
    hoursHeading: "Opening hours",
    findHeading: "Find us",
    directionsLabel: "Get directions",
  },

  orderButton: { short: "Order", long: "Order on WhatsApp" },

  footer: {
    note: "Chai, coffee and fresh bakes, every day of the week.",
    creditsIntro: "Photos from Pexels by",
    instagramLabel: "Instagram",
    demoLabel: "Demo site.",
  },

  photoCredits: [
    { photographer: "Swastik Arora", url: "https://www.pexels.com/photo/traditional-chai-making-10389156/" },
    { photographer: "Anthony Rahayel", url: "https://www.pexels.com/photo/fresh-buns-in-bakery-16107642/" },
    { photographer: "THONG NGUYEN", url: "https://www.pexels.com/photo/cozy-vintage-cafe-interior-with-natural-light-37546804/" },
    { photographer: "Abhinav Singh", url: "https://www.pexels.com/photo/masala-chai-with-ginger-on-marble-surface-29650995/" },
    { photographer: "mingche lee", url: "https://www.pexels.com/photo/vintage-chair-and-a-lamp-on-the-desk-17175332/" },
  ],

  newTab: "(opens in a new tab)",
  /** Personal previews for cold messages: ?for=Business+Name&city=City. See PreviewFor. */
  preview: {
    names: ["Kettle & Crumb"],
    madeFor: "Preview made for {name}.",
    note: "The menu, prices and photos here are made up. Yours would show your own, with ordering on WhatsApp.",
    cta: "Make it mine",
    dismiss: "Close the preview bar",
    whatsapp: "919555895510",
    message: "Hi Priyanshu! I saw the café website preview you made for {name}. I’d like to talk about one like it.",
    newTab: "(opens in a new tab)",
  },

  demoNotice:
    "Kettle & Crumb is a fictional café made for a portfolio demo. Contact details are placeholders.",

  hireStrip: {
    message: "This is a demo site by HeadScratch. Want one for your café or shop?",
    linkLabel: "Get in touch",
    // Portfolio URL. Leave empty to hide the strip.
    href: "https://headscratch.in/#contact",
    dismissLabel: "Hide this message",
  },
};
