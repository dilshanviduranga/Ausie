import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Prices", href: "#pricing" },
  { label: "Tracks", href: "#tracks" },
  { label: "Bookings", href: "#bookings" },
  { label: "Vehicles", href: "#vehicles" },
  { label: "Safety", href: "#safety" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-20">
        <span className="font-display text-2xl tracking-wider text-primary border border-primary px-4 py-1.5 rounded">LOGO</span>
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="hidden lg:inline-flex px-6 py-2.5 rounded-md bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity uppercase tracking-wider"
        >
          Book Now
        </a>
        <button onClick={() => setOpen(!open)} className="lg:hidden text-foreground">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden bg-background border-t border-border px-4 pb-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-sm text-muted-foreground hover:text-foreground uppercase tracking-wider"
            >
              {link.label}
            </a>
          ))}
          <a href="#contact" className="block px-4 py-2 rounded-md bg-primary text-primary-foreground text-center font-semibold text-sm uppercase">
            Book Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
