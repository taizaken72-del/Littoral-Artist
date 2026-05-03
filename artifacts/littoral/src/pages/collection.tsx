import { useState, useEffect, useCallback } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { artworks, type Artwork } from "@/lib/data";

function Lightbox({
  artwork,
  index,
  total,
  onClose,
  onPrev,
  onNext,
}: {
  artwork: Artwork;
  index: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button
        className="absolute top-6 right-6 z-10 text-white/70 hover:text-white transition-colors"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="w-7 h-7" />
      </button>

      {total > 1 && (
        <>
          <button
            className="absolute left-4 md:left-8 z-10 text-white/60 hover:text-white transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            className="absolute right-4 md:right-8 z-10 text-white/60 hover:text-white transition-colors p-2"
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </>
      )}

      <motion.div
        key={artwork.id}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="flex flex-col items-center px-16 md:px-24 max-h-screen"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={artwork.image}
          alt={artwork.title}
          className="max-h-[80vh] max-w-[90vw] object-contain"
        />
        <div className="mt-5 text-center">
          <p className="font-serif text-white text-xl">{artwork.title}</p>
          <p className="text-white/50 text-sm mt-1">{artwork.medium}</p>
        </div>
      </motion.div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-1.5">
        {artworks.map((_, i) => (
          <span
            key={i}
            className={`block h-0.5 transition-all duration-300 ${
              i === index ? "w-6 bg-white" : "w-3 bg-white/30"
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}

export default function Collection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + artworks.length) % artworks.length));
  }, []);

  const goNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % artworks.length));
  }, []);

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <FadeIn className="mb-20 text-center md:text-left">
        <h1 className="font-serif text-5xl md:text-6xl text-[#1C1C1C] mb-6">Collection</h1>
        <p className="font-sans text-lg text-[#6B7280] max-w-xl">
          A curated selection of original works.<br />Each piece is unique and available by inquiry.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
        {artworks.map((artwork, i) => (
          <FadeIn key={artwork.id} delay={i * 0.05}>
            <div
              className="group cursor-pointer"
              onClick={() => openLightbox(i)}
            >
              <div className="overflow-hidden aspect-[3/4] mb-5 bg-[#EAE3D9]">
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <h3 className="font-serif text-xl text-[#1C1C1C] mb-1">{artwork.title}</h3>
              <p className="text-sm text-[#B8C0C2] mb-3">{artwork.medium}</p>
              <Link
                href={`/collection/${artwork.id}`}
                className="text-xs tracking-widest uppercase text-[#BFA37A] opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => e.stopPropagation()}
              >
                Inquire
              </Link>
            </div>
          </FadeIn>
        ))}
      </div>

      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            artwork={artworks[lightboxIndex]}
            index={lightboxIndex}
            total={artworks.length}
            onClose={closeLightbox}
            onPrev={goPrev}
            onNext={goNext}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
