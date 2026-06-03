export interface Artwork {
  id: string;
  title: string;
  medium: string;
  dimensions?: string;
  images: string[];
  featured?: boolean;
}

import gallery1 from "../assets/gallery-1.jpg";
import gallery2 from "../assets/gallery-2.jpg";
import gallery3 from "../assets/gallery-3.jpg";
import gallery4 from "../assets/gallery-4.jpg";
import gallery5 from "../assets/gallery-5.jpg";
import gallery6 from "../assets/gallery-6.jpg";
import gallery7 from "../assets/gallery-7.jpg";
import gallery8 from "../assets/gallery-8.jpg";
import gallery9 from "../assets/gallery-9.jpg";
import gallery10 from "../assets/gallery-10.jpg";

import alt1 from "@assets/FullSizeRender_4_1777849669130.jpeg";
import alt2 from "@assets/FullSizeRender_2_1777850581229.jpeg";
import alt3 from "@assets/FullSizeRender_copy_1777851676667.jpeg";
import alt4 from "../assets/littoral-iv-b.jpg";
import alt5 from "@assets/FullSizeRender_3_1777850943680.jpeg";
import alt6 from "@assets/FullSizeRender_copy_2_1777852017865.jpeg";
import alt7 from "@assets/FullSizeRender_copy_3_1777850013226.jpeg";
import alt8 from "@assets/FullSizeRender_copy_4_1777851336057.jpeg";
import alt9 from "@assets/FullSizeRender_copy_5_1777852368646.jpeg";
import alt10 from "@assets/FullSizeRender_5_1777850374601.jpeg";

export const artworks: Artwork[] = [
  {
    id: "littoral-i",
    title: "Eagle River",
    medium: "Live edge wood and black epoxy resin",
    dimensions: "23.75×8 inches",
    images: [gallery1, alt1],
    featured: true,
  },
  {
    id: "littoral-ii",
    title: "My Blue Heaven",
    medium: "Burl wood and ocean epoxy resin",
    dimensions: "16.40×6.40 inches",
    images: [gallery2, alt2],
    featured: true,
  },
  {
    id: "littoral-iii",
    title: "Gratful Island",
    medium: "Live edge slab and teal epoxy resin",
    dimensions: "26.5×21.5 inches",
    images: [gallery3, alt3],
    featured: true,
  },
  {
    id: "littoral-iv",
    title: "The Baths",
    medium: "Live edge wood and teal epoxy resin",
    dimensions: "28.75×12 inches",
    images: [gallery4, alt4],
  },
  {
    id: "littoral-v",
    title: "The Cliffs of Barbuda",
    medium: "Olive slab and ocean epoxy resin",
    dimensions: "46×25 inches",
    images: [gallery5, alt5],
  },
  {
    id: "littoral-vi",
    title: "Sandy Spit",
    medium: "Wood slab and sage epoxy resin",
    dimensions: "47×20 inches",
    images: [gallery6, alt6],
  },
  {
    id: "littoral-vii",
    title: "Barbuda Coast",
    medium: "Live edge wood and ocean epoxy resin",
    dimensions: "38.5×9.5 inches",
    images: [gallery7, alt7],
  },
  {
    id: "littoral-viii",
    title: "North Siargao",
    medium: "Burl wood and ocean epoxy resin",
    dimensions: "24.5×16.5 inches",
    images: [gallery8, alt8],
  },
  {
    id: "littoral-ix",
    title: "Glacier Rift",
    medium: "Live edge wood and teal epoxy resin",
    dimensions: "47×11 inches",
    images: [gallery9, alt9],
  },
  {
    id: "littoral-x",
    title: "Cenote",
    medium: "Burl wood and sage epoxy resin",
    dimensions: "32×11.5 inches",
    images: [gallery10, alt10],
  },
  {
    id: "crystal-beach",
    title: "Crystal Beach",
    medium: "Live edge wood and epoxy resin",
    dimensions: "24×72 inches",
    images: ["/artwork-crystal-beach.jpg"],
  },
  {
    id: "norman-island-bvi",
    title: "Norman Island, BVI",
    medium: "Live edge wood and epoxy resin",
    dimensions: "19×23.5 inches",
    images: ["/artwork-norman-island.jpg"],
  },
  {
    id: "flat-earth",
    title: "Flat Earth",
    medium: "Live edge wood and epoxy resin",
    dimensions: "42 inches diameter",
    images: ["/artwork-flat-earth.jpg"],
  },
  {
    id: "rocky-point",
    title: "Rocky Point",
    medium: "Live edge wood and epoxy resin",
    dimensions: "72×30 inches",
    images: ["/artwork-rocky-point.jpg"],
  },
  {
    id: "rio-celeste",
    title: "Rio Celeste",
    medium: "Live edge redwood and epoxy resin",
    dimensions: "14×25.75 inches",
    images: ["/artwork-rio-celeste.jpg"],
  },
  {
    id: "the-silent-eruption",
    title: "The Silent Eruption",
    medium: "Live edge wood and epoxy resin",
    dimensions: "50×12 inches",
    images: ["/artwork-the-silent-eruption.jpg"],
  },
  {
    id: "the-secret-right",
    title: "The Secret Right",
    medium: "Live edge wood and ocean epoxy resin",
    dimensions: "22.5×9.5 inches",
    images: ["/artwork-the-secret-right.jpg"],
  },
  {
    id: "the-blue-grotto",
    title: "The Blue Grotto",
    medium: "Live edge wood and turquoise epoxy resin",
    dimensions: "22×7.55 inches",
    images: ["/artwork-the-blue-grotto.jpg"],
  },
  {
    id: "coral-bay",
    title: "Coral Bay",
    medium: "Live edge wood and epoxy resin",
    dimensions: "35.25×12 inches",
    images: ["/artwork-coral-bay.jpg"],
  },
];
