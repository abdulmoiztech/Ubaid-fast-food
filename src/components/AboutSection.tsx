import { IMAGES } from '../assets';
import { Award, ShieldCheck, Flame, Users } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-neutral-950 border-t border-neutral-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner with Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Block */}
          <div className="lg:col-span-6 space-y-6">
            <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-1">
              Traditional Taste, Modern Standards
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-2 leading-tight">
              Savor the Legacy of Karachi's Smoked BBQ
            </h2>
            <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 rounded-full" />
            
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Located in the heart of Liaquatabad, Karachi, *Ubaid Fast Food* was born out of a deep-rooted passion for authentic, sizzling Pakistani barbeque and crisp paratha rolls. Over the years, we have grown to be a staple destination for local late-night foodies seeking robust spice profiles and hygienic cooking.
            </p>

            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              We operate daily from *07:00 PM until 05:00 AM*, fueling the legendary Karachi midnight dining culture. Whether it is our succulent Behari Chicken Tikka grilled over smoky coals, our cheesy and golden crispy Zinger burgers, or our overflowing Shawarma Lava Pizza, every single dish is crafted by master chefs using premium local ingredients and high hygiene standards.
            </p>

            {/* Quality Icons Grid */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="flex gap-3">
                <div className="w-10 h-10 bg-red-600/10 text-red-500 rounded-xl flex items-center justify-center shrink-0 border border-red-500/15">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Authentic Coal Smoked</h4>
                  <p className="text-xs text-gray-500">Live charcoal grilling for rich smoky flavors.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center shrink-0 border border-amber-500/15">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Healthy & Hygienic</h4>
                  <p className="text-xs text-gray-500">Fresh vegetable oils and thoroughly cleaned meat.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 bg-amber-500/10 text-amber-500 rounded-xl flex items-center justify-center shrink-0 border border-amber-500/15">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Highly Affordable</h4>
                  <p className="text-xs text-gray-500">Premium portions and authentic taste for local prices.</p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 bg-red-600/10 text-red-500 rounded-xl flex items-center justify-center shrink-0 border border-red-500/15">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">Cozy Family Setup</h4>
                  <p className="text-xs text-gray-500">Separated, secure cubicles for comfortable dining.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Picture frame */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-16/10 rounded-3xl overflow-hidden shadow-2xl border border-neutral-850 bg-neutral-900 group">
              <img
                src={IMAGES.ambiance}
                alt="Ubaid Fast Food dining interior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
            </div>

            {/* Float details block */}
            <div className="absolute -bottom-6 -left-6 bg-gradient-to-r from-red-600 to-amber-500 p-5 rounded-2xl shadow-xl text-white max-w-xs border border-amber-500/20 hidden sm:block">
              <span className="font-mono text-[9px] uppercase tracking-widest block opacity-75">Customer Commitment</span>
              <span className="font-serif font-bold text-base block mt-1">"Healthy, Hygienic & Fresh Foods"</span>
              <span className="text-xs mt-1 block opacity-90">— Our Daily Promise</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
