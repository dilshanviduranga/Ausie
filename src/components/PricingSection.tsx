import { Users, Clock, Car, Check } from "lucide-react";

const plans = [
  {
    name: "Off-Road Track",
    type: "Individual",
    price: "$10",
    duration: "10 mins",
    scale: "",
    ageBadge: "",
    description:
      "Perfect For The Focused Pilot Looking To Master Technical Terrain And Refine Their Scaling Skills On Specialized Courses.",
    boldNote: "",
    players: "1 Player",
    durationLabel: "10 Mins",
    vehicles: "1 Vehicle",
    popular: false,
  },
  {
    name: "Construction standard",
    type: "Individual",
    price: "$12",
    duration: "10 mins",
    scale: "(1:12–1:14)",
    ageBadge: "",
    description:
      "Master The Hydraulic Controls. Move Earth And Complete Precision Tasks In Our Scale Site.",
    boldNote: "",
    players: "1 Player",
    durationLabel: "10 Mins",
    vehicles: "2 Vehicle",
    popular: true,
  },
  {
    name: "Construction Premium",
    type: "Individual",
    price: "$15",
    duration: "10 mins",
    scale: "(1:6–1:10)",
    ageBadge: "AGE 10+",
    description:
      "Master The Hydraulic Controls. Move Earth And Complete Precision Tasks In Our Scale Site",
    boldNote: "(Staff Briefing + Bond / ID Hold)",
    players: "1 Player",
    durationLabel: "10 Mins",
    vehicles: "3 Vehicle",
    popular: false,
  },
];

const packages = [
  {
    badge: "Save $10",
    name: "Family Off-Road Pack",
    type: "Family",
    price: "$80",
    priceNote: "30 mins off-road",
    subtitle: "2 Kids + 1 Adult (3 Total)",
    description: "The Ultimate Family Showdown! Race Together On The Big Circuit With Personalized Setup.",
    features: ["Quality family time", "Perfect for weekends", "Shared experience", "Best value option"],
    cta: "GET FAMILY PACK",
  },
  {
    badge: "Save $10",
    name: "Birthday Party",
    type: "Group",
    price: "$250–$300",
    priceNote: "6 kids / 45 mins",
    subtitle: "",
    description: "Private Track Access, Dedicated Host, And Customized Racing Tournament For Your Group.",
    features: ["Private session", "Dedicated staff", "Custom activities", "Memorable experience"],
    cta: "ENQUIRE NOW",
  },
];

const PricingSection = () => (
  <section id="pricing" className="py-20 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/10 to-transparent" />
    <div className="relative z-10 container">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
        CHOOSE YOUR <span className="text-primary">TRACK</span>
      </h2>
      <p className="text-muted-foreground text-center mb-14 text-sm max-w-lg mx-auto">
        All Sessions Include Safety Briefing, Equipment, And Expert Guidance
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto items-end">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative rounded-2xl p-6 border flex flex-col ${
              plan.popular
                ? "border-primary bg-card shadow-[0_0_30px_-10px_hsl(36_100%_50%/0.3)] md:-mt-4 md:pb-8"
                : "border-border/60 bg-card shadow-[0_0_20px_-10px_hsl(36_100%_50%/0.15)]"
            }`}
          >
            <h3 className="font-display text-2xl text-foreground leading-tight">{plan.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-primary text-sm font-semibold">{plan.type}</p>
              {plan.ageBadge && (
                <span className="text-[10px] font-bold border border-primary text-primary px-2 py-0.5 rounded-full">
                  {plan.ageBadge}
                </span>
              )}
            </div>

            <div className="mt-4 mb-1">
              <span className="font-display text-4xl text-primary">{plan.price}</span>
              <span className="text-muted-foreground text-sm"> / {plan.duration}</span>
            </div>
            {plan.scale && (
              <p className="text-primary text-xs font-medium mb-3">{plan.scale}</p>
            )}
            {!plan.scale && <div className="mb-3" />}

            <p className="text-muted-foreground text-xs leading-relaxed mb-6 min-h-[3.5rem]">
              {plan.description}
              {plan.boldNote && (
                <span className="font-bold text-foreground"> {plan.boldNote}</span>
              )}
            </p>

            <div className="border-t border-border/40 pt-4 mt-auto space-y-3 mb-6">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Users className="w-4 h-4 text-primary" /> Player Count
                </span>
                <span className="font-bold text-foreground">{plan.players}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="w-4 h-4 text-primary" /> Duration
                </span>
                <span className="font-bold text-foreground">{plan.durationLabel}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-muted-foreground">
                  <Car className="w-4 h-4 text-primary" /> Vehicles
                </span>
                <span className="font-bold text-foreground">{plan.vehicles}</span>
              </div>
            </div>

            <a
              href="#bookings"
              className={`w-full py-3 rounded-full font-display text-lg tracking-wider transition-opacity hover:opacity-90 border-2 border-primary text-center block ${
                plan.popular
                  ? "bg-primary text-primary-foreground"
                  : "text-primary bg-transparent"
              }`}
            >
              Book Now
            </a>
          </div>
        ))}
      </div>

      {/* Package Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto mt-10">
        {packages.map((pkg) => (
          <div key={pkg.name} className="rounded-2xl border border-border/40 bg-card p-6">
            <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider">
              {pkg.badge}
            </span>
            <h3 className="font-display text-2xl text-foreground">{pkg.name}</h3>
            <p className="text-primary text-sm font-semibold mb-2">{pkg.type}</p>
            <div className="mb-1">
              <span className="font-display text-3xl text-primary">{pkg.price}</span>
              <span className="text-muted-foreground text-sm"> / {pkg.priceNote}</span>
            </div>
            {pkg.subtitle && (
              <p className="text-foreground text-sm font-medium mb-3">{pkg.subtitle}</p>
            )}
            {!pkg.subtitle && <div className="mb-3" />}
            <p className="text-muted-foreground text-xs leading-relaxed mb-5">{pkg.description}</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 mb-6">
              {pkg.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <button className="px-8 py-3 rounded-full border-2 border-primary text-primary font-display text-lg tracking-wider hover:opacity-90 transition-opacity uppercase">
              {pkg.cta}
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
