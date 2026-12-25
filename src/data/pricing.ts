/** Starting prices in rupees, set by Nakul (2026-12-26). The quote itself follows one conversation. */

export type Tier = {
  name: string;
  blurb: string;
  /** a starting price in whole rupees; leave out to show `ask` instead */
  rupees?: number;
  ask?: string;
  duration: string;
};

export const tiers: Tier[] = [
  {
    name: "The Scroll",
    blurb: "A landmark site, custom-coded.",
    rupees: 4999,
    duration: "4–8 weeks",
  },
  {
    name: "The Stronghold",
    blurb: "A full platform or web app.",
    rupees: 8999,
    duration: "8–16 weeks",
  },
  {
    name: "The Commission",
    blurb: "Something strange. Our favorite kind.",
    ask: "let's talk",
    duration: "scoped together",
  },
];
