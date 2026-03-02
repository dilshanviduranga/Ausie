import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer className="bg-background py-16">
    <div className="container">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 mb-10">
        {/* Logo & Description */}
        <div>
          <span className="inline-block font-display text-2xl tracking-wider text-primary border border-primary px-4 py-1.5 rounded mb-4">LOGO</span>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Australia's Premier RC Experience For Families Seeking Quality Adventure Time.
          </p>
        </div>

        {/* Contacts */}
        <div>
          <h4 className="font-display text-xl text-foreground mb-5 tracking-wider">Contacts</h4>
          <ul className="space-y-4">
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Info@Crawler.Com</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">(03) 9123 4567</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary shrink-0" />
              <span className="text-sm text-muted-foreground">123 Adventure Road<br />Sydney NSW 2000</span>
            </li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h4 className="font-display text-xl text-foreground mb-5 tracking-wider">Follow Us</h4>
          <div className="flex gap-3">
            {[
              { name: "Instagram", icon: <Instagram className="w-5 h-5" /> },
              { name: "Facebook", icon: <Facebook className="w-5 h-5" /> },
              { name: "TikTok", icon: <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" /></svg> },
            ].map((item) => (
              <a
                key={item.name}
                href="#"
                className="w-10 h-10 rounded-full border border-primary/40 flex items-center justify-center text-primary hover:opacity-80 transition-colors"
                style={{ backgroundColor: '#282828' }}
                aria-label={item.name}
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6 text-center">
        <p className="text-xs text-muted-foreground">© 2026 RC Crawler Experience. All Rights Reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
