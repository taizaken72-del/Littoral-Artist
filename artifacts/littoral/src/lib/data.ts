export interface Artwork {
  id: string;
  title: string;
  medium: string;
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

export const artworks: Artwork[] = [
  {
    id: "littoral-i",
    title: "Littoral I",
    medium: "Live edge wood and black epoxy resin",
    images: [gallery1],
    featured: true,
  },
  {
    id: "littoral-ii",
    title: "Littoral II",
    medium: "Burl wood and ocean epoxy resin",
    images: [gallery2],
    featured: true,
  },
  {
    id: "littoral-iii",
    title: "Littoral III",
    medium: "Live edge slab and teal epoxy resin",
    images: [gallery3],
    featured: true,
  },
  {
    id: "littoral-iv",
    title: "Littoral IV",
    medium: "Live edge wood and teal epoxy resin",
    images: [gallery4],
  },
  {
    id: "littoral-v",
    title: "Littoral V",
    medium: "Olive slab and ocean epoxy resin",
    images: [gallery5],
  },
  {
    id: "littoral-vi",
    title: "Littoral VI",
    medium: "Wood slab and sage epoxy resin",
    images: [gallery6],
  },
  {
    id: "littoral-vii",
    title: "Littoral VII",
    medium: "Live edge wood and ocean epoxy resin",
    images: [gallery7],
  },
  {
    id: "littoral-viii",
    title: "Littoral VIII",
    medium: "Burl wood and ocean epoxy resin",
    images: [gallery8],
  },
  {
    id: "littoral-ix",
    title: "Littoral IX",
    medium: "Live edge wood and teal epoxy resin",
    images: [gallery9],
  },
  {
    id: "littoral-x",
    title: "Littoral X",
    medium: "Burl wood and sage epoxy resin",
    images: [gallery10],
  },
];
