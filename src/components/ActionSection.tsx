import actionFamily from "@/assets/action-family.png";
import actionClimb from "@/assets/action-climb.png";

const images = [actionFamily, actionClimb, actionFamily, actionClimb, actionFamily, actionClimb];

const ActionSection = () => (
  <section id="gallery" className="py-20">
    <div className="container">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
        SEE THE <span className="text-primary">ACTION</span>
      </h2>
      <p className="text-muted-foreground text-center mb-12 text-sm max-w-lg mx-auto">
        Real Moments From Our RC Adventure Park
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {images.map((img, i) => (
          <div key={i} className="rounded-xl overflow-hidden border border-primary/30 group shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
            <img
              src={img}
              alt={`Action shot ${i + 1}`}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ActionSection;
