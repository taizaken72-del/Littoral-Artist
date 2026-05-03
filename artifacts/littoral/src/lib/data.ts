export interface Artwork {
  id: string;
  title: string;
  medium: string;
  dimensions: string;
  image: string;
  featured?: boolean;
}

import artwork1 from "../assets/artwork-1.png";
import artwork2 from "../assets/artwork-2.png";
import artwork3 from "../assets/artwork-3.png";
import artwork4 from "../assets/artwork-4.png";
import artwork5 from "../assets/artwork-5.png";
import artwork6 from "../assets/artwork-6.png";
import artwork7 from "../assets/artwork-7.png";
import artwork8 from "../assets/artwork-8.png";
import artwork9 from "../assets/artwork-9.png";
import artwork10 from "../assets/artwork-10.png";
import artwork11 from "../assets/artwork-11.png";
import artwork12 from "../assets/artwork-12.png";
import artwork13 from "../assets/artwork-13.png";
import artwork14 from "../assets/artwork-14.png";
import artwork15 from "../assets/artwork-15.png";
import artwork16 from "../assets/artwork-16.png";
import artwork17 from "../assets/artwork-17.png";
import artwork18 from "../assets/artwork-18.png";
import artwork19 from "../assets/artwork-19.png";
import artwork20 from "../assets/artwork-20.png";
import artwork21 from "../assets/artwork-21.png";
import artwork22 from "../assets/artwork-22.png";

export const artworks: Artwork[] = [
  {
    id: "horizon-study-i",
    title: "Horizon Study I",
    medium: "Oil and sand on canvas",
    dimensions: "48\" × 60\"",
    image: artwork1,
    featured: true,
  },
  {
    id: "deep-water-elegy",
    title: "Deep Water Elegy",
    medium: "Mixed media on linen",
    dimensions: "60\" × 72\"",
    image: artwork2,
    featured: true,
  },
  {
    id: "coastal-convergence",
    title: "Coastal Convergence",
    medium: "Acrylic and ash on canvas",
    dimensions: "36\" × 48\"",
    image: artwork3,
  },
  {
    id: "midnight-swell",
    title: "Midnight Swell",
    medium: "Oil on canvas",
    dimensions: "72\" × 72\"",
    image: artwork4,
    featured: true,
  },
  {
    id: "salt-and-shadow",
    title: "Salt and Shadow",
    medium: "Mixed media on wood panel",
    dimensions: "40\" × 40\"",
    image: artwork5,
  },
  {
    id: "pacific-tide",
    title: "Pacific Tide",
    medium: "Oil and pigment on canvas",
    dimensions: "48\" × 60\"",
    image: artwork6,
  },
  {
    id: "stillness-descending",
    title: "Stillness Descending",
    medium: "Acrylic on linen",
    dimensions: "60\" × 48\"",
    image: artwork7,
  },
  {
    id: "memory-of-water",
    title: "Memory of Water",
    medium: "Oil on canvas",
    dimensions: "36\" × 36\"",
    image: artwork8,
  },
  {
    id: "open-horizon",
    title: "Open Horizon",
    medium: "Oil on canvas",
    dimensions: "48\" × 60\"",
    image: artwork9,
  },
  {
    id: "seafoam-study",
    title: "Seafoam Study",
    medium: "Acrylic on linen",
    dimensions: "40\" × 50\"",
    image: artwork10,
  },
  {
    id: "tide-pool-dusk",
    title: "Tide Pool, Dusk",
    medium: "Mixed media on wood panel",
    dimensions: "36\" × 36\"",
    image: artwork11,
  },
  {
    id: "silver-passage",
    title: "Silver Passage",
    medium: "Oil on canvas",
    dimensions: "60\" × 48\"",
    image: artwork12,
  },
  {
    id: "before-the-storm",
    title: "Before the Storm",
    medium: "Oil and sand on canvas",
    dimensions: "72\" × 60\"",
    image: artwork13,
    featured: true,
  },
  {
    id: "first-light",
    title: "First Light",
    medium: "Acrylic and pigment on canvas",
    dimensions: "48\" × 48\"",
    image: artwork14,
  },
  {
    id: "deep-indigo",
    title: "Deep Indigo",
    medium: "Oil on canvas",
    dimensions: "60\" × 72\"",
    image: artwork15,
  },
  {
    id: "shoreline-study",
    title: "Shoreline Study",
    medium: "Oil on canvas",
    dimensions: "40\" × 50\"",
    image: artwork16,
  },
  {
    id: "morning-fog",
    title: "Morning Fog",
    medium: "Acrylic on linen",
    dimensions: "48\" × 60\"",
    image: artwork17,
  },
  {
    id: "breaking-blue",
    title: "Breaking Blue",
    medium: "Mixed media on canvas",
    dimensions: "60\" × 60\"",
    image: artwork18,
  },
  {
    id: "low-tide-bronze",
    title: "Low Tide, Bronze",
    medium: "Oil and ash on canvas",
    dimensions: "48\" × 36\"",
    image: artwork19,
  },
  {
    id: "golden-hour-calm",
    title: "Golden Hour Calm",
    medium: "Oil on canvas",
    dimensions: "54\" × 48\"",
    image: artwork20,
  },
  {
    id: "night-coast",
    title: "Night Coast",
    medium: "Acrylic and sand on canvas",
    dimensions: "60\" × 48\"",
    image: artwork21,
  },
  {
    id: "luminous-expanse",
    title: "Luminous Expanse",
    medium: "Oil on linen",
    dimensions: "72\" × 60\"",
    image: artwork22,
    featured: true,
  },
];
