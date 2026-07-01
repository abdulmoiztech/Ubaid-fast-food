import { Phone, MapPin, Clock, Mail, MessageSquare } from 'lucide-react';

export default function Footer({ setActiveTab }: { setActiveTab: (tab: string) => void }) {
  const handleNavClick = (id: string) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 pt-16 pb-8 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Logo & Slogan */}
          <div className="md:col-span-1">
            <span className="font-serif text-2xl font-bold text-white tracking-wide block mb-3">
              Ubaid Fast Food
            </span>
            <p className="text-sm leading-relaxed text-gray-500 mb-5">
              Serving Karachi's most mouthwatering Behari Chicken Tikka, sizzling Seekh Kabab rolls, and cheese-pull Pizza Fries. Savor the authentic taste of premium fast food and live coal BBQ!
            </p>
            <div className="flex space-x-3">
              {['TikTok', 'Instagram', 'Facebook'].map((social) => (
                <a
                  key={social}
                  href={
                    social === 'TikTok'
                      ? 'https://www.tiktok.com/@ubaid_fastfood'
                      : social === 'Instagram'
                      ? 'https://www.instagram.com/ubaid_fastfood'
                      : 'https://facebook.com/ubaidfastfood'
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-neutral-900 hover:bg-amber-500 hover:text-neutral-950 flex items-center justify-center transition-colors text-xs font-semibold text-gray-300"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 tracking-wider uppercase text-xs">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { id: 'home', label: 'Home Page' },
                { id: 'menu', label: 'Interactive Menu' },
                { id: 'gallery', label: 'Photo Gallery' },
                { id: 'reservation', label: 'Table Booking' },
                { id: 'about', label: 'Our Story' },
                { id: 'contact', label: 'Contact Us' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.id)}
                    className="hover:text-amber-500 transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Restaurant Timing */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 tracking-wider uppercase text-xs">
              Opening Hours
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Clock className="w-4.5 h-4.5 text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <span className="block text-gray-300 font-medium">Daily Service</span>
                  <span className="text-xs text-gray-500">07:00 PM – 05:00 AM</span>
                </div>
              </li>
              <li className="flex items-start space-x-2">
                <Clock className="w-4.5 h-4.5 text-red-500 mt-0.5 shrink-0" />
                <div>
                  <span className="block text-gray-300 font-medium">Home Delivery Timing</span>
                  <span className="text-xs text-gray-500">Within 45 Minutes max</span>
                </div>
              </li>
              <li className="border-t border-neutral-900 pt-3 text-[11px] leading-relaxed text-amber-500/80 font-mono">
                * Note: Closed briefly on Friday during afternoon, and daily open throughout the night! Delivery available across Liaquatabad & nearby areas.
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-white font-semibold mb-4 tracking-wider uppercase text-xs">
              Get in Touch
            </h3>
            <ul className="space-y-3.5 text-sm text-gray-300">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4.5 h-4.5 text-amber-500 mt-1 shrink-0" />
                <span className="text-xs leading-relaxed text-gray-400">
                  Shop # No 51/1 C-1 Area, opposite Sapna Beauty Parlour, Liaquatabad # 2, Karachi, Pakistan.
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <a href="tel:03459379070" className="hover:text-amber-500 text-xs">
                  0345-9379070 / 0317-2327790
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4.5 h-4.5 text-amber-500 shrink-0" />
                <a href="mailto:ubaidfastfood@gmail.com" className="hover:text-amber-500 text-xs">
                  ubaidfastfood@gmail.com
                </a>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/923459379070"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 rounded-lg text-[#25D366] text-xs font-semibold transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  WhatsApp Direct
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="border-t border-neutral-900 pt-8 mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 Ubaid Fast Food Karachi. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 font-mono text-amber-600/60">
            Healthy, Hygienic & Fresh Foods
          </p>
        </div>
      </div>
    </footer>
  );
}
