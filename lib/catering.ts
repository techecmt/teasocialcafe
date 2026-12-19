/**
 * Catering content shared by the home-page section and /catering-in-qatar.
 *
 * The photos are real spreads from our corporate catering jobs, all shot in
 * portrait (900×1600), so every grid that shows them uses a 3:4 or taller
 * frame rather than cropping them into squares.
 */

export const CATERING_PATH = "/catering-in-qatar";

/** Bump when the catering page's facts change: it feeds the visible
 *  "Last updated" line and the page's schema `dateModified`. */
export const CATERING_UPDATED = "2026-12-19";

export type CateringPhoto = { src: string; alt: string };

export const CATERING_PHOTOS: CateringPhoto[] = [
  { src: "/catering/27.jpeg", alt: "Mini burgers topped with cherry tomatoes on a corporate catering buffet in Doha" },
  { src: "/catering/16.jpeg", alt: "Fresh fruit tarts with strawberry, kiwi and mango on a catering platter" },
  { src: "/catering/21.jpeg", alt: "Butter croissants and cinnamon rolls under a buffet dome" },
  { src: "/catering/15.jpeg", alt: "Individually boxed smoked salmon and cucumber sandwiches" },
  { src: "/catering/10.jpeg", alt: "Mahalabiya cups garnished with pistachio for an office event in Qatar" },
  { src: "/catering/22.jpeg", alt: "Grilled chicken wraps and cheese pastries on a catering tray" },
  { src: "/catering/3.jpeg", alt: "Two-tier stand of golden samosas and puff pastries" },
  { src: "/catering/2.jpeg", alt: "Tea Social Cafe fresh juice bottles for corporate catering" },
  { src: "/catering/7.jpeg", alt: "Fruit cups, yoghurt parfaits and salad cups ready to grab" },
  { src: "/catering/14.jpeg", alt: "Salmon sandwiches on a stand above a tray of muffins" },
  { src: "/catering/1.jpeg", alt: "Mini sliders served under a clear dome on a copper stand" },
  { src: "/catering/23.jpeg", alt: "Mini pizzas and cheese bakes for a corporate breakfast in Doha" },
  { src: "/catering/9.jpeg", alt: "Fresh fruit salad cups for a healthy catering option" },
  { src: "/catering/17.jpeg", alt: "Round platter of fruit tarts with a labelled buffet card" },
  { src: "/catering/24.jpeg", alt: "Tray of freshly baked croissants for office catering" },
  { src: "/catering/13.jpeg", alt: "Individual garden salad cups on a buffet table" },
  { src: "/catering/8.jpeg", alt: "Boxed sandwiches and chocolate and vanilla muffins" },
  { src: "/catering/4.jpeg", alt: "Savoury mini buns under a buffet dome at a Qatar office event" },
  { src: "/catering/19.jpeg", alt: "Assorted savoury pastries on a covered catering tray" },
  { src: "/catering/5.jpeg", alt: "Mixed pastry tray with wraps and cheese bakes" },
  { src: "/catering/6.jpeg", alt: "Cheese and vegetable puffs on a copper buffet stand" },
  { src: "/catering/11.jpeg", alt: "Rows of fresh fruit cups with mango and grapes" },
  { src: "/catering/12.jpeg", alt: "Salmon sandwich boxes above a tray of muffins" },
  { src: "/catering/18.jpeg", alt: "Chocolate and vanilla muffins on a catering table" },
  { src: "/catering/20.jpeg", alt: "Fruit tarts under a clear cake dome" },
  { src: "/catering/25.jpeg", alt: "Triangle sandwiches and pastries on a buffet stand in Doha" },
];

/** What a spread can include — mirrors the menu picker on the enquiry form. */
export const CATERING_MENU = [
  { title: "Sandwiches & Wraps", desc: "Smoked salmon, grilled chicken wraps and classic triangles." },
  { title: "Pastries & Croissants", desc: "Butter croissants, cinnamon rolls and cheese bakes." },
  { title: "Savoury Bites", desc: "Mini burgers, samosas, puffs and mini pizzas." },
  { title: "Fruit & Salad Cups", desc: "Fresh fruit cups, parfaits and garden salads." },
  { title: "Desserts", desc: "Fruit tarts, muffins and mahalabiya." },
  { title: "Juices & Drinks", desc: "Fresh juices, plus our bubble tea and coffee on request." },
] as const;
