import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/10 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center space-y-8">
          <blockquote className="text-3xl md:text-4xl font-light text-white/90 italic">
            "If you have a body, you are an athlete."
          </blockquote>

          <div className="flex justify-center gap-6 mt-8">
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors transform hover:scale-110 duration-300"
              aria-label="Instagram"
            >
              <Instagram size={24} />
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors transform hover:scale-110 duration-300"
              aria-label="Twitter"
            >
              <Twitter size={24} />
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors transform hover:scale-110 duration-300"
              aria-label="Facebook"
            >
              <Facebook size={24} />
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors transform hover:scale-110 duration-300"
              aria-label="YouTube"
            >
              <Youtube size={24} />
            </a>
          </div>

          <div className="pt-8 border-t border-white/10">
            <p className="text-white/50 text-sm">
              This is a conceptual informational project inspired by Nike.
            </p>
            <p className="text-white/40 text-xs mt-2">
              © 2026 Nike Inspired Concept. All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
