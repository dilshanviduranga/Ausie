import { useState, useCallback, useEffect, useRef } from "react";
import { Calendar } from "@/components/ui/calendar";
import { ChevronLeft, ChevronRight, CreditCard, Check, Info, Clock, Minus, Plus } from "lucide-react";
import { format } from "date-fns";
import vehicleRc from "@/assets/vehicle-rc.png";
import trackBoulder from "@/assets/track-boulder.jpg";
import trackJungle from "@/assets/track-jungle.jpg";
import trackNight from "@/assets/track-night.jpg";

const timeSlots = [
  "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM", "12:30 PM",
  "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM",
  "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM",
];

const trackData = [
  {
    id: "offroad",
    name: "Offroad",
    image: trackBoulder,
    vehicles: [
      { id: "utv", name: "UTV", rate: 10, status: "Available" as const, image: vehicleRc },
      { id: "atv", name: "ATV", rate: 10, status: "Available" as const, image: vehicleRc },
      { id: "dirt-bike", name: "Dirt Bike", rate: 10, status: "In Use" as const, image: vehicleRc },
    ],
  },
  {
    id: "construction",
    name: "Construction",
    image: trackNight,
    vehicles: [
      { id: "excavator", name: "Excavator", rate: 10, status: "Available" as const, image: vehicleRc },
      { id: "bulldozer", name: "Bulldozer", rate: 10, status: "Available" as const, image: vehicleRc },
      { id: "dump-truck", name: "Dump Truck", rate: 10, status: "In Use" as const, image: vehicleRc },
    ],
  },
  {
    id: "industrial",
    name: "Industrial",
    image: trackJungle,
    vehicles: [
      { id: "crane", name: "Crane", rate: 12, status: "Available" as const, image: vehicleRc },
      { id: "forklift", name: "Forklift", rate: 10, status: "Available" as const, image: vehicleRc },
      { id: "loader", name: "Loader", rate: 10, status: "In Use" as const, image: vehicleRc },
    ],
  },
];

const durations = [
  { label: "1 Hour", price: 54, discount: 10, originalPrice: 60 },
  { label: "2 Hours", price: 96, discount: 20, originalPrice: 120 },
  { label: "10 Minutes", price: 10, discount: 0, originalPrice: 100 },
];

const STEPS = ["Date & Time", "Vehicle", "Track", "Duration", "Payment"] as const;

const BookingSection = () => {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [date, setDate] = useState<Date | undefined>();
  const [time, setTime] = useState("");
  const [track, setTrack] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [duration, setDuration] = useState("");
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [agreed, setAgreed] = useState(false);

  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash === "#bookings") {
        setStarted(true);
        setTimeout(() => {
          sectionRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    };
    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  useEffect(() => {
    if (started) {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [step, started]);

  const selectedTrack = trackData.find((t) => t.id === track);
  const selectedVehicle = trackData.flatMap((t) => t.vehicles).find((v) => v.id === vehicle);
  const selectedDuration = durations.find((d) => d.label === duration);
  const canPay = cardName && cardNumber && cardExpiry && cardCvc && email;

  // All vehicles across all tracks for step 1
  const allVehicles = trackData.flatMap((t) => t.vehicles);

  const canNext = useCallback(() => {
    if (step === 0) return !!date && !!time;
    if (step === 1) return !!vehicle;
    if (step === 2) return !!track;
    if (step === 3) return !!duration && agreed;
    return false;
  }, [step, date, time, vehicle, track, duration, agreed]);

  const formatDuration = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m.toString().padStart(2, "0")}m`;
  };

  // Get available vehicles for selected track
  const availableVehicles = selectedTrack?.vehicles || [];

  if (!started) return <div id="bookings" ref={sectionRef} />;

  return (
    <section id="bookings" ref={sectionRef} className="py-12 sm:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="relative z-10 container max-w-3xl px-4 sm:px-6">
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
          BOOK YOUR <span className="text-primary">SESSION</span>
        </h2>
        <p className="text-muted-foreground text-center mb-8 text-sm">
          Select Your Preferences And Secure Your Spot
        </p>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-0.5 sm:gap-1 mb-8 sm:mb-10 overflow-x-auto">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center gap-0.5 sm:gap-1 flex-shrink-0">
              <div className="flex flex-col items-center">
                <div
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold transition-colors ${
                    i < step
                      ? "bg-primary text-primary-foreground"
                      : i === step
                      ? "border-2 border-primary text-primary"
                      : "border border-border text-muted-foreground"
                  }`}
                >
                  {i < step ? <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : i + 1}
                </div>
                <span className="text-[8px] sm:text-[10px] mt-1 text-muted-foreground hidden sm:block">{label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`w-4 sm:w-16 h-px mx-0.5 sm:mx-1 ${i < step ? "bg-primary" : "bg-border"}`} />
              )}
            </div>
          ))}
        </div>

        {/* STEP 0: Date & Time */}
        {step === 0 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
              <h3 className="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">
                Select Date & Time
              </h3>
              <div className="flex flex-col sm:flex-row gap-0">
                <div className="flex-1 flex justify-center overflow-x-auto">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(d) => d < new Date()}
                    className="rounded-lg sm:rounded-r-none border border-border sm:border-r-0 p-2 sm:p-3 pointer-events-auto w-full max-w-full"
                  />
                </div>
                <div className="w-full sm:w-36 border border-border sm:border-l-0 rounded-lg sm:rounded-l-none flex flex-col">
                  <p className="text-xs text-muted-foreground px-3 pt-3 pb-2 border-b border-border font-medium">Sessions</p>
                  <div className="flex-1 overflow-y-auto max-h-[240px] py-1">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        onClick={() => setTime(t)}
                        className={`w-full flex items-center gap-2 px-3 py-1.5 text-xs transition-colors ${
                          time === t
                            ? "bg-primary/15 text-primary font-semibold"
                            : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                        }`}
                      >
                        <Clock className="w-3 h-3 flex-shrink-0" />
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Select Vehicle */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
              <h3 className="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">
                Select Vehicle
              </h3>
              <div className="space-y-0 divide-y divide-border/40 max-h-[400px] overflow-y-auto">
                {trackData.flatMap((t) => t.vehicles).filter((v, i, arr) => arr.findIndex((x) => x.id === v.id) === i).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => v.status === "Available" && setVehicle(v.id)}
                    disabled={v.status !== "Available"}
                    className={`w-full flex items-center gap-4 sm:gap-6 py-4 transition-all text-left ${
                      vehicle === v.id
                        ? "bg-primary/5"
                        : v.status !== "Available"
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:bg-primary/5 cursor-pointer"
                    }`}
                  >
                    <img src={v.image} alt={v.name} className="w-14 h-12 sm:w-28 sm:h-20 object-contain flex-shrink-0" />
                    <div className="flex-1 space-y-1 sm:space-y-1.5 min-w-0">
                      <p className="font-display text-base sm:text-xl text-foreground truncate">{v.name}</p>
                      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                        <span className={`text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded ${
                          v.status === "Available" ? "bg-green-600/80 text-white" : "bg-muted text-muted-foreground"
                        }`}>Available</span>
                        <span className={`text-[10px] sm:text-xs font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded ${
                          v.status === "In Use" ? "bg-red-500/80 text-white" : "bg-muted text-muted-foreground"
                        }`}>In Use</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Rate per 10 minutes: ${v.rate}</p>
                    </div>
                    {vehicle === v.id && (
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Select Track */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div className="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
              <h3 className="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">
                Select Track
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {trackData.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTrack(t.id)}
                    className={`group rounded-xl border-2 overflow-hidden transition-all hover:scale-[1.02] ${
                      track === t.id
                        ? "border-primary shadow-[0_0_20px_-6px_hsl(36_100%_50%/0.4)]"
                        : "border-border/60 hover:border-primary/50"
                    }`}
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-secondary/30">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-3">
                      <p className="font-display text-lg text-foreground">{t.name}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Duration + Terms */}
        {step === 3 && (
          <div className="animate-in fade-in duration-300">
            <div className="rounded-xl border border-primary/30 bg-card p-3 sm:p-5 space-y-3">
            <h3 className="font-display text-lg sm:text-xl text-foreground flex items-center gap-2">
              Select Duration
            </h3>

            {/* Duration stepper */}
            <div className="flex items-center justify-center gap-0 mb-8">
              <button
                onClick={() => setDurationMinutes(Math.max(10, durationMinutes - 10))}
                className="w-12 h-12 flex items-center justify-center border border-border rounded-l-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="h-12 px-8 flex items-center justify-center border-y border-border text-foreground font-display text-lg min-w-[120px]">
                {formatDuration(durationMinutes)}
              </div>
              <button
                onClick={() => setDurationMinutes(Math.min(180, durationMinutes + 10))}
                className="w-12 h-12 flex items-center justify-center border border-border rounded-r-lg text-muted-foreground hover:text-foreground hover:bg-primary/10 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Duration cards */}
            <div className="space-y-3 mb-8">
              {durations.map((d) => (
                <button
                  key={d.label}
                  onClick={() => setDuration(d.label)}
                  className={`w-full flex items-center justify-between p-5 rounded-xl border-2 transition-all ${
                    duration === d.label
                      ? "border-primary bg-primary/10 shadow-[0_0_20px_-8px_hsl(36_100%_50%/0.3)]"
                      : "border-border/60 hover:border-primary/50"
                  }`}
                >
                  <div className="text-left">
                    <p className="font-display text-lg text-foreground">{d.label}</p>
                    {d.discount > 0 && (
                      <p className="text-xs text-primary">+ Apply {d.discount}% Discount</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl text-foreground">${d.price.toFixed(2)}</p>
                    {d.originalPrice && (
                      <p className="text-xs text-muted-foreground line-through">${d.originalPrice}</p>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Terms */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 rounded-xl border border-border/60 p-4 bg-secondary/30">
                <Info className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <div className="text-xs text-muted-foreground leading-relaxed">
                  <p className="font-semibold text-foreground mb-1">Booking Policy</p>
                  <p>You <strong className="text-foreground">can cancel</strong> your booking for free up until <strong className="text-foreground">1 hour</strong> before the start time.</p>
                </div>
              </div>

              <label className="flex items-start gap-3 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-primary accent-primary"
                />
                <span className="text-sm text-muted-foreground">
                  I agree to the <span className="text-primary underline">Terms & Conditions</span> and <span className="text-primary underline">Booking Policy</span>
                </span>
              </label>
            </div>
            </div>
          </div>
        )}

        {/* STEP 4: Payment */}
        {step === 4 && selectedDuration && (
          <div className="animate-in fade-in duration-300">
            <h3 className="font-display text-2xl sm:text-3xl text-foreground mb-1">Payment</h3>
            <div className="w-16 h-0.5 bg-primary mb-8" />

            <div className="rounded-xl border border-border/60 p-3 sm:p-5 space-y-3 mb-6 sm:mb-8">
              <h4 className="font-display text-lg text-primary">Booking Summary</h4>
              <div className="grid grid-cols-2 gap-y-2 text-sm">
                <span className="text-muted-foreground">Date</span>
                <span className="text-foreground text-right">{date ? format(date, "PPP") : ""}</span>
                <span className="text-muted-foreground">Time</span>
                <span className="text-foreground text-right">{time}</span>
                <span className="text-muted-foreground">Track</span>
                <span className="text-foreground text-right">{selectedTrack?.name}</span>
                <span className="text-muted-foreground">Vehicle</span>
                <span className="text-foreground text-right">{selectedVehicle?.name}</span>
                <span className="text-muted-foreground">Duration</span>
                <span className="text-foreground text-right">{duration}</span>
              </div>
              <div className="border-t border-border/40 pt-3 flex items-center justify-between">
                <span className="font-display text-lg text-foreground">Total</span>
                <div className="text-right">
                  <span className="font-display text-2xl text-primary">${selectedDuration.price.toFixed(2)}</span>
                  {selectedDuration.discount > 0 && (
                    <p className="text-xs text-primary">{selectedDuration.discount}% discount applied</p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-display text-lg text-foreground flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" /> Payment Details
              </h4>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jenny.rosen@example.com" className="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Name on card</label>
                <input type="text" value={cardName} onChange={(e) => setCardName(e.target.value)} placeholder="Jenny Rosen" className="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">Card number</label>
                <input type="text" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} placeholder="4242 4242 4242 4242" maxLength={19} className="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">Expiry</label>
                  <input type="text" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} placeholder="MM / YY" maxLength={7} className="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
                <div>
                  <label className="text-xs text-muted-foreground mb-1 block">CVC</label>
                  <input type="text" value={cardCvc} onChange={(e) => setCardCvc(e.target.value)} placeholder="CVC" maxLength={4} className="w-full rounded-lg border border-border/60 bg-secondary/30 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 sm:mt-10 pt-4 sm:pt-6 border-t border-border/40">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
          ) : (
            <div />
          )}

          {step === 4 ? (
            <button
              disabled={!canPay}
              className={`flex items-center gap-2 px-6 sm:px-10 py-2.5 sm:py-3 rounded-lg font-display text-base sm:text-lg tracking-wider transition-all ${
                canPay
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              Pay {selectedDuration ? `$${selectedDuration.price.toFixed(2)}` : ""}
            </button>
          ) : (
            <button
              onClick={() => canNext() && setStep(step + 1)}
              disabled={!canNext()}
              className={`flex items-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-display text-base sm:text-lg tracking-wider transition-all ${
                canNext()
                  ? "bg-primary text-primary-foreground hover:opacity-90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
