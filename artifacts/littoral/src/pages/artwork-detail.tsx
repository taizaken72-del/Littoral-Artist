import { useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";

export default function ArtworkDetail({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const artwork = artworks.find(a => a.id === params.id);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    setCurrentIndex(0);
  }, [params.id]);

  if (!artwork) {
    setLocation("/collection");
    return null;
  }

  const images = artwork.images;
  const hasMultiple = images.length > 1;

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex(i => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex(i => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!hasMultiple) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [hasMultiple, goPrev, goNext]);

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-8 md:px-16 lg:px-24 flex flex-col">
      <FadeIn className="mb-12">
        <Link href="/collection" className="inline-flex items-center space-x-2 text-sm tracking-widest uppercase text-[#B8C0C2] hover:text-[#1C1C1C] transition-colors">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>
      </FadeIn>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        <FadeIn className="w-full lg:w-2/3" delay={0.1}>
          <div className="relative bg-[#EAE3D9] w-full overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.img
                key={currentIndex}
                src={images[currentIndex]}
                alt={`${artwork.title} — view ${currentIndex + 1}`}
                className="w-full h-auto object-cover"
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {hasMultiple && (
              <>
                <button
                  onClick={goPrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#1C1C1C] p-2 transition-colors"
                  aria-label="Previous photo"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={goNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-[#1C1C1C] p-2 transition-colors"
                  aria-label="Next photo"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {hasMultiple && (
            <div className="flex gap-2 mt-4">
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > currentIndex ? 1 : -1); setCurrentIndex(i); }}
                  className={`flex-1 aspect-[4/3] overflow-hidden transition-opacity ${i === currentIndex ? "opacity-100 ring-1 ring-[#1C1C1C]" : "opacity-50 hover:opacity-80"}`}
                >
                  <img src={src} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </FadeIn>

        <FadeIn className="w-full lg:w-1/3 lg:sticky lg:top-40" delay={0.2}>
          <h1 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">{artwork.title}</h1>

          {hasMultiple && (
            <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-6">
              {currentIndex + 1} / {images.length}
            </p>
          )}

          <div className="space-y-4 mb-12 border-t border-b border-[#EAE3D9] py-8">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-1">Medium</p>
              <p className="text-[#1C1C1C]">{artwork.medium}</p>
            </div>
            <div className="pt-4">
              <p className="text-sm tracking-widests uppercase text-[#1C1C1C]">Available by inquiry</p>
            </div>
          </div>

          <Link href="/viewing" className="w-full block text-center border border-[#1C1C1C] text-[#1C1C1C] px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#1C1C1C] hover:text-[#F8F6F2] transition-colors">
            Request Acquisition
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
