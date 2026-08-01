import { Icon } from "../ui/Icon";

export function Footer() {
  return (
    <footer className="hidden md:block bg-inverse-surface text-inverse-on-surface w-full mt-xl border-t border-outline-variant/20">
      <div className="grid grid-cols-4 gap-lg px-lg py-xl max-w-7xl mx-auto">
        <div className="col-span-1">
          <span className="text-headline-md text-white block mb-md">Dining Zone</span>
          <p className="text-white/60 text-body-md mb-lg">
            Premium tech-driven dining experiences at your fingertips. Discover, book, and enjoy the
            best culinary destinations.
          </p>
          <div className="flex gap-md">
            <Icon name="public" className="text-white/60 hover:text-primary-fixed cursor-pointer transition-colors" />
            <Icon name="alternate_email" className="text-white/60 hover:text-primary-fixed cursor-pointer transition-colors" />
            <Icon name="share" className="text-white/60 hover:text-primary-fixed cursor-pointer transition-colors" />
          </div>
        </div>
        <div className="col-span-1">
          <h4 className="text-white font-semibold text-label-lg mb-lg">Company</h4>
          <div className="flex flex-col gap-sm">
            {["About Us", "Partner with Us", "Careers", "Blog"].map((l) => (
              <a key={l} href="#" className="text-white/60 hover:text-primary-fixed hover:underline transition-all text-body-md">
                {l}
              </a>
            ))}
          </div>
        </div>
        <div className="col-span-1">
          <h4 className="text-white font-semibold text-label-lg mb-lg">Support</h4>
          <div className="flex flex-col gap-sm">
            {["Help Center", "Terms of Service", "Privacy Policy", "Contact"].map((l) => (
              <a key={l} href="#" className="text-white/60 hover:text-primary-fixed hover:underline transition-all text-body-md">
                {l}
              </a>
            ))}
          </div>
        </div>
        <div className="col-span-1">
          <h4 className="text-white font-semibold text-label-lg mb-lg">Newsletter</h4>
          <p className="text-white/60 text-body-md mb-md">Subscribe for exclusive dining offers.</p>
          <div className="flex flex-col gap-sm">
            <input
              className="bg-white/10 border border-white/20 rounded-lg text-white p-2 text-sm placeholder:text-white/40"
              placeholder="Enter your email"
              type="email"
            />
            <button className="bg-primary px-4 py-2 rounded-lg text-white font-semibold text-label-lg transition-transform active:scale-95 hover:bg-primary/90">
              Subscribe
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-lg py-lg border-t border-white/10 text-center">
        <p className="text-white/50 text-body-md">&copy; 2026 Dining Zone. All rights reserved.</p>
      </div>
    </footer>
  );
}
