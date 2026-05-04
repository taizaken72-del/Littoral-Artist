import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";
import FadeIn from "@/components/FadeIn";
import artistPortrait from "@assets/4104F469-E607-4BDA-97BD-F1D97A035EF8_1777931082824.PNG";

export default function About() {
  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

        <FadeIn className="w-full lg:w-1/2 order-2 lg:order-1">
          <div>
            <h1 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-8">Jonathan Greenberg</h1>

            <div className="space-y-6 text-[#1C1C1C]/80 font-light text-lg leading-relaxed">
              <p>
                Littoral is the convergence point. It is the space between land and sea, the threshold where stillness meets motion. For over a decade, Jonathan Greenberg has painted from the Pacific coast, creating works that capture the brutal, quiet poetry of the ocean.
              </p>
              <p>
                His process is subtractive as much as it is additive—layering ash, salt, and pigment, only to strip it away. The result is a collection of works that feel excavated rather than painted, holding the memory of water within the canvas.
              </p>
              <p>
                Operating outside the traditional gallery system, Littoral is an independent collection available strictly to private collectors. It maintains a resolute focus on craft, presence, and the intrinsic value of the artwork itself.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn className="w-full lg:w-1/2 order-1 lg:order-2" delay={0.2}>
          <div className="aspect-[3/4] w-full bg-[#EAE3D9] overflow-hidden scale-110 origin-center">
            <img
              src={artistPortrait}
              alt="Jonathan Greenberg"
              className="w-full h-full object-cover"
            />
          </div>
        </FadeIn>

      </div>

      <div className="mt-32 py-12 border-t border-[#EAE3D9] flex items-center justify-center gap-8">
        <a href="mailto:romi@nosaraart.com" className="text-[#1C1C1C]/40 hover:text-[#1C1C1C] transition-colors">
          <Mail className="w-5 h-5" />
        </a>
        <a href="https://www.instagram.com/nosaraart?igsh=MWFxYmR3dm1teXI0cQ==" target="_blank" rel="noopener noreferrer" className="text-[#1C1C1C]/40 hover:text-[#1C1C1C] transition-colors">
          <SiInstagram className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
