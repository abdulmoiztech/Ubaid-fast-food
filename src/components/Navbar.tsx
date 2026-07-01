import { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, Utensils, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onCartClick: () => void;
  showAdmin: boolean;
  setShowAdmin: (show: boolean) => void;
}

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onCartClick,
  showAdmin,
  setShowAdmin,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'reservation', label: 'Book Table' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpen(false);
    if (showAdmin) {
      setShowAdmin(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-neutral-950/95 backdrop-blur-md shadow-lg border-b border-amber-500/10 py-3'
          : 'bg-gradient-to-b from-neutral-950 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleNavClick('home')}
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="bg-gradient-to-r from-red-600 to-amber-500 p-2 rounded-lg text-white group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-2xl font-bold text-white tracking-wide group-hover:text-amber-400 transition-colors">
                Ubaid Fast Food
              </span>
              <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase">
                Liaquatabad, Karachi
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-medium text-sm tracking-wide uppercase transition-all relative py-1 ${
                  activeTab === item.id && !showAdmin
                    ? 'text-amber-500'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                {item.label}
                {activeTab === item.id && !showAdmin && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-600 to-amber-500 rounded-full" />
                )}
              </button>
            ))}

            {/* Admin toggle */}
            <button
              onClick={() => {
                setShowAdmin(!showAdmin);
                setIsOpen(false);
              }}
              className={`p-1.5 rounded-lg border text-xs flex items-center gap-1.5 transition-all ${
                showAdmin
                  ? 'bg-amber-500/20 text-amber-400 border-amber-500/50'
                  : 'text-neutral-400 hover:text-white border-neutral-800 hover:border-neutral-700'
              }`}
              title="Admin Dashboard"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Manager</span>
            </button>
          </div>

          {/* Cart & Mobile Trigger */}
          <div className="flex items-center space-x-3">
            {/* Cart Button */}
            <button
              id="navbar-cart-trigger"
              onClick={onCartClick}
              className="relative p-2.5 bg-neutral-900/80 border border-neutral-800 rounded-full text-white hover:text-amber-400 hover:border-amber-500/30 transition-all flex items-center justify-center cursor-pointer group"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-pulse border border-neutral-950">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-gray-300 hover:text-white bg-neutral-900 border border-neutral-800 rounded-lg md:hidden hover:border-neutral-700 transition-all"
            >
              {isOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="md:hidden bg-neutral-950/95 backdrop-blur-lg border-b border-neutral-900 py-4 px-4 space-y-3 absolute top-full left-0 w-full shadow-2xl transition-all">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium uppercase tracking-wide transition-all ${
                  activeTab === item.id && !showAdmin
                    ? 'bg-amber-500/10 text-amber-500 border-l-2 border-amber-500'
                    : 'text-gray-300 hover:bg-neutral-900/60'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-2 border-t border-neutral-900">
              <button
                onClick={() => {
                  setShowAdmin(!showAdmin);
                  setIsOpen(false);
                }}
                className={`w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium flex items-center gap-2 transition-all ${
                  showAdmin
                    ? 'bg-amber-500/20 text-amber-400 border-l-2 border-amber-500'
                    : 'text-neutral-400 hover:bg-neutral-900/40'
                }`}
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Store Manager Panel</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
