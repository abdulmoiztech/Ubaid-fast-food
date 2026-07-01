import { useState, useEffect } from 'react';
import { MenuItem } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import ReservationSection from './components/ReservationSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import AdminDashboard from './components/AdminDashboard';
import { IMAGES } from './assets';
import { motion } from 'motion/react';
import { Flame, Star, Compass, Clock, MapPin, Check, Plus, MessageCircle, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch Menu Items from Express API on Load
  const fetchMenu = async () => {
    try {
      const response = await fetch('/api/menu');
      const data = await response.json();
      setMenuItems(data);
    } catch (error) {
      console.error("Error loading menu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMenu();
  }, [showAdmin]); // Refetch when admin status changes (to show updated availabilities)

  // CART LOGIC
  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    // Open cart drawer immediately for positive reinforcement
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  };

  const updateQuantity = (itemId: string, delta: number) => {
    setCart((prev) => {
      return prev
        .map((entry) => {
          if (entry.item.id === itemId) {
            const newQty = entry.quantity + delta;
            return { ...entry, quantity: newQty };
          }
          return entry;
        })
        .filter((entry) => entry.quantity > 0);
    });
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((total, entry) => total + entry.quantity, 0);

  // Page change helper
  const changePage = (id: string) => {
    setActiveTab(id);
    setShowAdmin(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Helper to map item to source path
  const getItemImage = (item: MenuItem) => {
    const imgKey = item.image;
    if (imgKey === 'bbqDish') return IMAGES.bbqDish;
    if (imgKey === 'zingerBurger') return IMAGES.zingerBurger;
    if (imgKey === 'pizzaFries') return IMAGES.pizzaFries;
    if (imgKey === 'pizza') return IMAGES.pizza;
    if (imgKey === 'rolls') return IMAGES.rolls;
    if (imgKey === 'pasta') return IMAGES.pasta;

    // Direct dynamic matching based on name and category
    const categoryLower = item.category.toLowerCase();
    const nameLower = item.name.toLowerCase();

    if (nameLower.includes('pizza fries')) {
      return IMAGES.pizzaFries;
    }
    if (nameLower.includes('pizza') || categoryLower.includes('pizza')) {
      return IMAGES.pizza;
    }
    if (nameLower.includes('roll') || categoryLower.includes('rolls')) {
      return IMAGES.rolls;
    }
    if (nameLower.includes('pasta') || nameLower.includes('lazaniya') || nameLower.includes('alfredo')) {
      return IMAGES.pasta;
    }
    if (categoryLower.includes('bbq') || categoryLower.includes('grill') || nameLower.includes('boti') || nameLower.includes('kabab') || nameLower.includes('tikka')) {
      return IMAGES.bbqDish;
    }
    if (nameLower.includes('burger')) {
      return IMAGES.zingerBurger;
    }
    if (nameLower.includes('broast') || nameLower.includes('fried chicken')) {
      return IMAGES.zingerBurger;
    }

    // Default high-quality placeholder for other dishes
    return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60';
  };

  // 3-4 Featured dishes (filtered from menuItems)
  const featuredDishes = menuItems.filter((i) => i.isFeatured).slice(0, 4);

  return (
    <div className="bg-neutral-950 min-h-screen text-gray-200 selection:bg-amber-500 selection:text-neutral-900" id="ubaid-app-container">
      {/* Dynamic Header / Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={changePage}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
        showAdmin={showAdmin}
        setShowAdmin={setShowAdmin}
      />

      {/* Floating Buttons */}
      <WhatsAppButton />

      {showAdmin ? (
        <main className="pt-20">
          <AdminDashboard />
        </main>
      ) : (
        <main className="space-y-0">
          {activeTab === 'home' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {/* SECTION 1: HERO HOME */}
              <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
                {/* Background Image Banner with heavy warm vignette */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={IMAGES.hero}
                    alt="Smoky BBQ grilling"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-105 animate-pulse-slow"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/75 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/45" />
                </div>

                {/* Content box */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                  <div className="max-w-2xl space-y-6">
                    
                    {/* Visual Accent */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-600/10 border border-red-500/20 rounded-full text-red-500 text-xs font-mono font-bold tracking-wider uppercase animate-bounce-slow">
                      <Flame className="w-4 h-4 fill-red-500" />
                      Karachi's Sizzling Coal BBQ & Crispy Zinger Burgers
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs sm:text-sm text-amber-500 font-mono tracking-widest uppercase block">
                        Welcome to Liaquatabad's Pride
                      </span>
                      <h1 className="font-serif text-4xl sm:text-7xl font-bold text-white tracking-tight leading-none">
                        Ubaid Fast Food
                      </h1>
                    </div>

                    <p className="text-sm sm:text-lg text-gray-300 leading-relaxed max-w-xl font-light">
                      Savor the authentic taste of coal-grilled BBQ tikkas, crispy juicy chicken broast, loaded cheese pizza fries, and paratha rolls. Operating fresh throughout the night, delivering hot to your doorstep!
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <button
                        onClick={() => changePage('menu')}
                        className="px-8 py-4 bg-gradient-to-r from-red-600 to-amber-500 text-white rounded-2xl text-sm font-bold shadow-xl shadow-red-950/30 hover:shadow-red-950/50 hover:scale-103 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Compass className="w-4.5 h-4.5" />
                        Explore Interactive Menu
                      </button>
                      
                      <button
                        onClick={() => changePage('reservation')}
                        className="px-8 py-4 bg-neutral-950 border border-neutral-800 hover:border-neutral-700 hover:text-amber-500 text-white rounded-2xl text-sm font-bold active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Book A Dining Table
                      </button>
                    </div>

                    {/* Quick Meta details */}
                    <div className="grid grid-cols-3 gap-4 pt-10 border-t border-neutral-800/40 text-[11px] sm:text-xs text-gray-400 font-mono">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>07:00 PM – 05:00 AM</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>Liaquatabad # 2</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-green-500 shrink-0" />
                        <span className="text-green-500 font-bold">100% Halal & Hygienic</span>
                      </div>
                    </div>

                  </div>
                </div>
              </section>

              {/* FEATURED SIGNATURE DISHES */}
              <section className="py-24 bg-neutral-950 border-t border-neutral-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  
                  <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-6">
                    <div>
                      <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-1">Authentic Cravings</span>
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">Our Signature Dishes</h2>
                      <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 rounded-full mt-3" />
                    </div>
                    
                    <button
                      onClick={() => changePage('menu')}
                      className="text-amber-500 hover:text-white hover:underline text-sm font-bold flex items-center gap-1 transition-all"
                    >
                      View Full Menu
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  {loading ? (
                    <div className="text-center py-16 text-xs font-mono text-gray-500">Loading food specialties...</div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                      {featuredDishes.length > 0 ? (
                        featuredDishes.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => changePage('menu')}
                            className="bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden hover:border-amber-500/20 transition-all duration-300 flex flex-col group cursor-pointer"
                          >
                            <div className="aspect-4/3 relative overflow-hidden bg-neutral-950">
                              <img
                                src={getItemImage(item)}
                                alt={item.name}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                              />
                            </div>
                            
                            <div className="p-4 flex-grow flex flex-col justify-between">
                              <div>
                                <span className="text-[9px] text-amber-500 font-mono tracking-widest uppercase block mb-1">
                                  {item.category}
                                </span>
                                <h3 className="text-sm font-bold text-white line-clamp-1 mb-1 group-hover:text-amber-400 transition-colors">
                                  {item.name}
                                </h3>
                                <p className="text-[11px] text-gray-500 line-clamp-2 leading-relaxed">
                                  {item.description || "Fresh, smoking-hot delicious taste perfect for late night cravings."}
                                </p>
                              </div>
                              
                              <div className="flex items-center justify-between pt-3 mt-4 border-t border-neutral-850">
                                <span className="text-sm font-mono font-bold text-white">Rs. {item.price}/-</span>
                                <span className="text-[10px] text-amber-500 font-semibold border border-amber-500/20 rounded px-1.5 py-0.5 bg-amber-500/5">
                                  Most Loved
                                </span>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-gray-500 col-span-4 text-center py-6">Connecting to restaurant menu...</p>
                      )}
                    </div>
                  )}
                </div>
              </section>

              {/* INTEGRATED TEASER ABOUT CARD FOR STUNNING ARCHITECTURAL SENSE */}
              <section className="py-20 bg-neutral-900 border-t border-neutral-950">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="bg-neutral-950 border border-neutral-850 p-8 sm:p-12 rounded-3xl flex flex-col md:flex-row items-center gap-8 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl" />
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500 border border-amber-500/20 shrink-0">
                      <Star className="w-10 h-10 fill-amber-500/20" />
                    </div>
                    <div className="space-y-4 text-center md:text-left flex-grow">
                      <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase block">Our Heritage</span>
                      <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">Karachi's Sizzling Legacy Since 2012</h3>
                      <p className="text-sm text-gray-400 font-light leading-relaxed max-w-2xl">
                        Operating from Liaquatabad # 2, Ubaid Fast Food is Karachi's late-night benchmark for delicious coal BBQ, crispy hand-breaded broast, spicy loaded pizza fries, and customized roll platters. We combine pristine hygiene standards with rich local spices.
                      </p>
                      <button
                        onClick={() => changePage('about')}
                        className="text-xs text-amber-500 hover:text-amber-400 font-bold flex items-center gap-1.5 mt-2 mx-auto md:mx-0 cursor-pointer"
                      >
                        Explore Our Full Story
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {activeTab === 'menu' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MenuSection
                menuItems={menuItems}
                cart={cart}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
                updateQuantity={updateQuantity}
                clearCart={clearCart}
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
              />
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <GallerySection />
            </motion.div>
          )}

          {activeTab === 'reservation' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ReservationSection />
            </motion.div>
          )}

          {activeTab === 'about' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <AboutSection />
            </motion.div>
          )}

          {activeTab === 'contact' && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ContactSection />
            </motion.div>
          )}
        </main>
      )}

      {/* Footer */}
      <Footer setActiveTab={changePage} />
    </div>
  );
}
