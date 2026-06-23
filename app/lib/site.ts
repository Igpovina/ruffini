/**
 * Central site configuration.
 *
 * Everything that is likely to change (links, contact details, hours) lives
 * here so the rest of the app stays purely presentational. To add a new
 * button to the home page, just add an entry to `links` below.
 *
 * Future-friendly: this is also where you'd plug in a CMS or an env-driven
 * config if the site grows beyond a single landing page.
 */

export type IconName =
  | "menu"
  | "whatsapp"
  | "delivery"
  | "instagram"
  | "location"
  | "phone"
  | "clock";

export interface SiteLink {
  /** Visible button label. */
  label: string;
  /** Optional secondary line shown under the label. */
  description?: string;
  /** Destination URL (tel:, https:, mailto: …). */
  href: string;
  /** Icon shown on the left of the button. */
  icon: IconName;
  /** Renders the button in the highlighted (filled) style. */
  highlight?: boolean;
  /** Set false to hide without deleting (handy for seasonal links). */
  enabled?: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconName;
}

export const site = {
  name: "Casa Ruffini",
  /** Short line shown under the logo. */
  tagline: "Empanadas & pizzas, hechas en casa",
  /** Longer supporting line. */
  blurb: "Masa artesanal, horneado del día. Pedí y pasá a buscar o te lo llevamos.",

  /** Primary link-in-bio buttons, rendered top to bottom. */
  links: [
    {
      label: "Ver el menú",
      description: "Empanadas, pizzas y más",
      href: "/menu",
      icon: "menu",
      highlight: true,
    },
    {
      label: "Pedí por WhatsApp",
      description: "Te respondemos al toque",
      href: "https://wa.me/5490000000000",
      icon: "whatsapp",
    },
    {
      label: "Pedí online",
      description: "Delivery a domicilio",
      href: "#",
      icon: "delivery",
    },
    {
      label: "Cómo llegar",
      description: "Ver en el mapa",
      href: "#",
      icon: "location",
    },
  ] satisfies SiteLink[],

  /** Small icon row near the footer. */
  socials: [
    {
      label: "Instagram",
      href: "https://instagram.com/",
      icon: "instagram",
    },
  ] satisfies SocialLink[],

  contact: {
    phone: "+54 9 000 000 0000",
    address: "Tu dirección, Ciudad",
  },

  /** Opening hours, used by the menu page / future "open now" badge. */
  hours: [
    { days: "Lun – Jue", time: "19:00 – 23:30" },
    { days: "Vie – Sáb", time: "19:00 – 00:30" },
    { days: "Domingo", time: "19:00 – 23:30" },
  ],
} as const;

export type Site = typeof site;

/** Only the links that are currently enabled. */
export const activeLinks: readonly SiteLink[] = site.links.filter(
  (l: SiteLink) => l.enabled !== false,
);
