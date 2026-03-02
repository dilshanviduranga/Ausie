import { Users, ShieldCheck } from "lucide-react";

const safetyItems = [
  {
    icon: Users,
    title: "TRAINED STAFF",
    desc: "All staff members are trained in RC operation and safety protocols to ensure a secure experience.",
  },
  {
    icon: ShieldCheck,
    title: "SAFETY EQUIPMENT",
    desc: "Proper barriers, safety zones, and equipment maintenance ensure worry-free fun for everyone.",
  },
  {
    icon: Users,
    title: "TRAINED STAFF",
    desc: "All staff members are trained in RC operation and safety protocols to ensure a secure experience.",
  },
  {
    icon: ShieldCheck,
    title: "SAFETY EQUIPMENT",
    desc: "Proper barriers, safety zones, and equipment maintenance ensure worry-free fun for everyone.",
  },
];

const SafetySection = () => (
  <section id="safety" className="py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/15 to-primary/20" />
    <div className="relative z-10 container">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
        SAFETY FIRST, <span className="text-primary">ALWAYS</span>
      </h2>
      <p className="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
        Your Family's Safety Is Our Top Priority
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {safetyItems.map((item, i) => (
          <div
            key={i}
            className="rounded-2xl p-6 flex gap-4 items-start border border-border/30" style={{ backgroundColor: '#282828' }}
          >
            <div className="p-3 rounded-xl bg-primary/15 shrink-0">
              <item.icon className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h3 className="font-display text-lg text-foreground tracking-wider mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default SafetySection;
