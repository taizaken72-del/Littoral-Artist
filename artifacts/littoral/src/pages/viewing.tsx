import FadeIn from "@/components/FadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail } from "lucide-react";
import { SiInstagram } from "react-icons/si";

export default function Viewing() {
  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 bg-[#EAE3D9] flex flex-col items-center justify-center">
      <FadeIn className="max-w-2xl w-full mx-auto">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">Private Viewings</h1>
          <p className="text-lg text-[#1C1C1C]/70 max-w-lg mx-auto font-light">
            Private viewings are available in Nosara by appointment. For acquisitions, commissions, or gallery access, please submit an inquiry below.
          </p>
        </div>

        <form className="space-y-8 bg-[#F8F6F2] p-8 md:p-12 shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-xs tracking-widest uppercase text-[#1C1C1C]">Name</label>
            <Input 
              className="border-b border-[#B8C0C2] bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#1C1C1C] transition-colors"
              placeholder="Your full name"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs tracking-widest uppercase text-[#1C1C1C]">Email</label>
            <Input 
              type="email"
              className="border-b border-[#B8C0C2] bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#1C1C1C] transition-colors"
              placeholder="Your email address"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs tracking-widest uppercase text-[#1C1C1C]">Inquiry Details</label>
            <Textarea 
              className="border-b border-[#B8C0C2] bg-transparent rounded-none px-0 focus-visible:ring-0 focus-visible:border-[#1C1C1C] transition-colors min-h-[120px] resize-none"
              placeholder="Please provide details regarding your interest..."
            />
          </div>

          <button 
            type="submit"
            className="w-full border border-[#1C1C1C] bg-[#1C1C1C] text-[#F8F6F2] px-8 py-4 text-sm tracking-[0.2em] uppercase hover:bg-transparent hover:text-[#1C1C1C] transition-colors"
          >
            Request Private Viewing
          </button>
        </form>

        <div className="mt-12 flex items-center justify-center gap-8">
          <a href="mailto:romi@nosaraart.com" className="text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href="https://www.instagram.com/nosaraart?igsh=MWFxYmR3dm1teXI0cQ==" target="_blank" rel="noopener noreferrer" className="text-[#1C1C1C]/70 hover:text-[#1C1C1C] transition-colors">
            <SiInstagram className="w-5 h-5" />
          </a>
        </div>

      </FadeIn>
    </div>
  );
}
