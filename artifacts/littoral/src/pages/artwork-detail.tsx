import { useState, useCallback, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import FadeIn from "@/components/FadeIn";
import { artworks } from "@/lib/data";

export default function ArtworkDetail({ params }: { params: { id: string } }) {
  const [, setLocation] = useLocation();
  const artwork = artworks.find(a => a.id === params.id);
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    setIdx(0);
  }, [params.id]);

  if (!artwork) {
    setLocation("/collection");
    return null;
  }

  const images = artwork.images;
  const multi = images.length > 1;

  const prev = useCallback(() => {
    setDir(-1);
    setIdx(i => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setDir(1);
    setIdx(i => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!multi) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [multi, prev, next]);

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-8 md:px-16 lg:px-24 flex flex-col">
      <FadeIn className="mb-12">
        <Link
          href="/collection"
          className="inline-flex items-center space-x-2 text-sm tracking-widest uppercase text-[#B8C0C2] hover:text-[#1C1C1C] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Collection</span>
        </Link>
      </FadeIn>

      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
        {/* Image + carousel */}
        <FadeIn className="w-full lg:w-2/3" delay={0.1}>
          <div className="relative bg-[#EAE3D9] w-full overflow-hidden select-none">
            <AnimatePresence mode="wait" initial={false} custom={dir}>
              <motion.img
                key={idx}
                src={images[idx]}
                alt={`${artwork.title} — photo ${idx + 1}`}
                className="w-full h-auto object-cover block"
                custom={dir}
                initial={{ opacity: 0, x: dir * 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -30 }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
              />
            </AnimatePresence>

            {multi && (
              <>
                <button
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-0 top-0 h-full w-14 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/10 transition-colors"
                >
                  <ChevronLeft className="w-7 h-7" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-0 top-0 h-full w-14 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/10 transition-colors"
                >
                  <ChevronRight className="w-7 h-7" />
                </button>

                {/* Dot indicators */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => { setDir(i > idx ? 1 : -1); setIdx(i); }}
                      aria-label={`Photo ${i + 1}`}
                      className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                        i === idx ? "bg-white scale-125" : "bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </FadeIn>

        {/* Info panel */}
        <FadeIn className="w-full lg:w-1/3 lg:sticky lg:top-40" delay={0.2}>
          <h1 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
            {artwork.title}
          </h1>

          <div className="space-y-4 mb-12 border-t border-b border-[#EAE3D9] py-8">
            <div>
              <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-1">Medium</p>
              <p className="text-[#1C1C1C]">{artwork.medium}</p>
            </div>
            {artwork.dimensions && (
              <div>
                <p className="text-xs tracking-widest uppercase text-[#B8C0C2] mb-1">Dimensions</p>
                <p className="text-[#1C1C1C]">{artwork.dimensions}</p>
              </div>
            )}
            <div className="pt-4">
              <p className="text-sm tracking-widest uppercase text-[#1C1C1C]">Available by inquiry</p>
            </div>
          </div>

          <Link
            href="/viewing"
            className="w-full block text-center border border-[#1C1C1C] text-[#1C1C1C] px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-[#1C1C1C] hover:text-[#F8F6F2] transition-colors"
          >
            Request Acquisition
          </Link>
        </FadeIn>
      </div>
    </div>
  );
}
