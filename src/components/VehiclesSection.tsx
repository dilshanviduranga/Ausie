import vehicleRc from "@/assets/vehicle-rc.png";

const vehicles = [
  { name: "The Boulder Run", type: "Crawler", status: "AVAILABLE", statusColor: "text-green-500 border-green-500" },
  { name: "The Boulder Run", type: "Excavator", status: "HOLD", statusColor: "text-yellow-500 border-yellow-500" },
  { name: "The Boulder Run", type: "Crawler", status: "UNAVAILABLE", statusColor: "text-red-500 border-red-500" },
  { name: "The Boulder Run", type: "Crawler", status: "AVAILABLE", statusColor: "text-green-500 border-green-500" },
  { name: "The Boulder Run", type: "Excavator", status: "HOLD", statusColor: "text-yellow-500 border-yellow-500" },
  { name: "The Boulder Run", type: "Crawler", status: "UNAVAILABLE", statusColor: "text-red-500 border-red-500" },
];

const VehiclesSection = () => (
  <section id="vehicles" className="py-20">
    <div className="container">
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-center mb-2">
        FIND YOUR <span className="text-primary">VEHICLE</span>
      </h2>
      <p className="text-muted-foreground text-center mb-12 text-sm">
        Professional Grade Machinery
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {vehicles.map((v, i) => (
          <div key={i} className="rounded-xl border border-primary/30 bg-card p-3 shadow-[0_4px_20px_-6px_hsl(36_100%_50%/0.1)]">
            <img src={vehicleRc} alt={v.name} className="w-full h-44 object-cover rounded-lg" />
            <div className="px-1 py-3 flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg text-foreground">{v.name}</h3>
                <p className="text-xs text-primary font-semibold">{v.type}</p>
              </div>
              <span className={`text-[10px] font-bold border px-3 py-1 rounded-full uppercase tracking-wider ${v.statusColor}`}>
                {v.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default VehiclesSection;
