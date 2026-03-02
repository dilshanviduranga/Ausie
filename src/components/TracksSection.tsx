import trackBoulder from "@/assets/track-boulder.jpg";
import trackNight from "@/assets/track-night.jpg";
import trackJungle from "@/assets/track-jungle.jpg";

const tracks = [
  { name: "The Boulder Run", image: trackBoulder, tag: "OUTDOOR" },
  { name: "Heavy Site Alpha", image: trackNight, tag: "INDOOR" },
  { name: "The Jungle Crossing", image: trackJungle, tag: "OUTDOOR" },
  { name: "The Boulder Run", image: trackBoulder, tag: "OUTDOOR" },
  { name: "Heavy Site Alpha", image: trackNight, tag: "INDOOR" },
  { name: "The Jungle Crossing", image: trackJungle, tag: "OUTDOOR" },
];

const TracksSection = () => (
  <section id="tracks" className="py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
    <div className="relative z-10 container">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
        OUR CUSTOM <span className="text-primary">TRACKS</span>
      </h2>
      <p className="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
        Purpose-Built Australian Terrain For Maximum Adventure
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {tracks.map((track, i) => (
          <div key={`${track.name}-${i}`} className="rounded-xl overflow-hidden border-x border-b border-primary/30 bg-card shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
            <img
              src={track.image}
              alt={track.name}
              className="w-full h-56 object-cover hover:scale-105 transition-transform duration-500"
            />
            <div className="flex items-center justify-between px-4 py-3">
              <h3 className="font-display text-lg text-foreground">{track.name}</h3>
              <span className="text-[10px] font-bold border border-primary text-primary px-3 py-1 rounded-full uppercase tracking-wider">
                {track.tag}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TracksSection;
