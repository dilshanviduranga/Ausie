const CTASection = () => (
  <section id="contact" className="bg-primary py-20">
    <div className="container text-center">
      <h2 className="font-display text-3xl sm:text-4xl md:text-6xl mb-6">
        <span className="text-primary-foreground">READY FOR </span>
        <span className="text-foreground">ADVENTURE?</span>
      </h2>
      <p className="text-primary-foreground/80 max-w-xl mx-auto mb-10 text-base leading-relaxed">
        Join Thousands Of Australian Families Who've Discovered The Thrill Of RC Racing. Book Your Session Today!
      </p>
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center">
        <a href="#bookings" className="px-10 py-4 rounded-lg bg-primary-foreground font-display text-lg tracking-wider hover:opacity-90 transition-opacity uppercase text-foreground">
          Book Now
        </a>
        <button className="px-10 py-4 rounded-lg border-2 border-primary-foreground text-primary-foreground font-display text-lg tracking-wider hover:bg-primary-foreground/10 transition-colors">
          Get a Quote
        </button>
      </div>
    </div>
  </section>
);

export default CTASection;
