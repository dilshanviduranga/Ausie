import { ShieldCheck, Clock, UserRoundPlus } from "lucide-react";

const badges = [
  { icon: ShieldCheck, title: "SAFETY CERTIFIED", desc: "Lorem Ipsum" },
  { icon: Clock, title: "TIME DURATION", desc: "Lorem Ipsum" },
  { icon: UserRoundPlus, title: "AGE RESTRICTIONS", desc: "Lorem Ipsum" },
];

const BadgesSection = () => (
  <section className="relative py-10 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-primary/30 via-primary/15 to-transparent" />
    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto">
      {badges.map(({ icon: Icon, title, desc }, i) => (
        <div
          key={title}
          className="relative flex flex-col items-center justify-center py-8 px-6 text-center"
        >
          {i > 0 && (
            <div className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 w-px h-2/3 bg-gradient-to-b from-transparent via-muted-foreground/30 to-transparent" />
          )}
          <div className="p-3 rounded-full bg-primary/20 mb-3">
            <Icon className="w-8 h-8 text-primary" />
          </div>
          <p className="font-display text-lg text-foreground tracking-wider">{title}</p>
          <p className="text-xs text-muted-foreground mt-1">{desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default BadgesSection;
