export interface Artwork {
  id: string;
  title: string;
  medium: string;
  image: string;
  featured?: boolean;
}

import artwork1 from "../assets/real-artwork-1.jpg";
import artwork2 from "../assets/real-artwork-2.jpg";
import artwork3 from "../assets/real-artwork-3.png";
import artwork4 from "../assets/real-artwork-4.jpg";

export const artworks: Artwork[] = [
  {
    id: "littoral-i",
    title: "Littoral I",
    medium: "Burl wood and epoxy resin",
    image: artwork1,
    featured: true,
  },
  {
    id: "littoral-ii",
    title: "Littoral II",
    medium: "Live edge wood and epoxy resin",
    image: artwork2,
    featured: true,
  },
  {
    id: "littoral-iii",
    title: "Littoral III",
    medium: "Burl wood and epoxy resin",
    image: artwork3,
    featured: true,
  },
  {
    id: "littoral-iv",
    title: "Littoral IV",
    medium: "Live edge wood and epoxy resin",
    image: artwork4,
  },
];
