import { ArrowRight } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";


const HeroSection = () => (
  <section id="home" className="relative min-h-[60vh] sm:h-[75vh] flex flex-col overflow-hidden">
    <img src={heroBg} alt="Off-road adventure" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
    <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, hsl(20 14% 4% / 0.3) 0%, transparent 30%, hsl(20 14% 4% / 0.5) 80%, hsl(36 100% 50% / 0.25) 100%)" }} />
    
    <div className="relative z-10 container flex-1 flex items-start pt-24 sm:pt-32 md:pt-40 px-4 sm:px-8">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-foreground leading-none mb-4 sm:mb-6">
          UNLEASH THE <span className="text-primary">ADVENTURE</span>
        </h1>
        <p className="text-foreground max-w-md mb-8 text-base sm:text-lg font-extrabold leading-relaxed">
          Experience The Thrill Of Premium RC Off-Road Action. Perfect For Families, Adventure Seekers Looking For Quality Time Together.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#pricing" className="px-8 py-3 rounded-md bg-primary text-primary-foreground font-bold text-sm hover:opacity-90 transition-opacity uppercase tracking-wider">
            Book Now
          </a>
          <a href="#bookings" className="flex items-center gap-2 px-8 py-3 rounded-md border border-foreground/40 text-foreground font-semibold text-sm hover:bg-foreground/10 transition-colors">
            Group Bookings <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>

  </section>
);

export default HeroSection;
