export interface Artwork {
  id: string;
  title: string;
  medium: string;
  image: string;
  featured?: boolean;
}

import artwork1 from "../assets/real-artwork-1.jpg";
import artwork2 from "../assets/real-artwork-2.jpg";
import artwork3 from "../assets/real-artwork-3.jpg";
import artwork4 from "../assets/real-artwork-4.jpg";
import artwork5 from "../assets/real-artwork-5.jpg";
import artwork6 from "../assets/real-artwork-6.jpg";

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
  },
  {
    id: "littoral-iv",
    title: "Littoral IV",
    medium: "Live edge wood and epoxy resin",
    image: artwork4,
    featured: true,
  },
  {
    id: "littoral-v",
    title: "Littoral V",
    medium: "Burl wood and epoxy resin",
    image: artwork5,
  },
  {
    id: "littoral-vi",
    title: "Littoral VI",
    medium: "Live edge wood and epoxy resin",
    image: artwork6,
  },
];
