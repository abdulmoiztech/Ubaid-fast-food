import { useState, useMemo, FormEvent } from 'react';
import { MenuItem } from '../types';
import { Search, ShoppingCart, Plus, Minus, X, Trash2, Check, Flame, Award } from 'lucide-react';
import { IMAGES } from '../assets';

interface MenuSectionProps {
  menuItems: MenuItem[];
  cart: { item: MenuItem; quantity: number }[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, delta: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

export default function MenuSection({
  menuItems,
  cart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  isCartOpen,
  setIsCartOpen,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Checkout details
  const [checkoutName, setCheckoutName] = useState('');
  const [checkoutPhone, setCheckoutPhone] = useState('');
  const [checkoutType, setCheckoutType] = useState('Delivery'); // 'Delivery' or 'Takeaway'
  const [checkoutAddress, setCheckoutAddress] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);

  // Filter categories based on menu items
  const categories = useMemo(() => {
    const list = new Set(menuItems.map((item) => item.category));
    return ['All', ...Array.from(list)];
  }, [menuItems]);

  // Filter and search menu items
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description && item.description.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [menuItems, activeCategory, searchQuery]);

  const cartTotal = useMemo(() => {
    return cart.reduce((total, entry) => total + entry.item.price * entry.quantity, 0);
  }, [cart]);

  const cartItemsCount = useMemo(() => {
    return cart.reduce((count, entry) => count + entry.quantity, 0);
  }, [cart]);

  // Format and send order via WhatsApp
  const handleWhatsAppOrder = (e: FormEvent) => {
    e.preventDefault();
    if (!checkoutName || !checkoutPhone) {
      alert("Please provide your Name and Phone number to proceed.");
      return;
    }
    if (checkoutType === 'Delivery' && !checkoutAddress) {
      alert("Please provide your delivery address.");
      return;
    }

    setIsOrdering(true);

    let message = `*--- NEW ORDER FROM UBAID FAST FOOD WEBSITE ---*\n\n`;
    message += `*Customer Details:*\n`;
    message += `• *Name:* ${checkoutName}\n`;
    message += `• *Phone:* ${checkoutPhone}\n`;
    message += `• *Service Type:* ${checkoutType}\n`;
    
    if (checkoutType === 'Delivery') {
      message += `• *Delivery Address:* ${checkoutAddress}\n`;
    }
    message += `\n*Items Ordered:*\n`;
    
    cart.forEach((entry, idx) => {
      const itemTotal = entry.item.price * entry.quantity;
      message += `${idx + 1}. *${entry.item.name}* \n   [Qty: ${entry.quantity}] - Rs. ${entry.item.price}/- (Total: Rs. ${itemTotal}/-)\n`;
    });

    message += `\n*TOTAL ORDER AMOUNT: Rs. ${cartTotal}/-*\n\n`;
    message += `_Please confirm my order, thank you!_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappNumber = '923459379070'; // Ubaid Fast Food Phone
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(url, '_blank');
    setIsOrdering(false);
    setIsCartOpen(false);
    clearCart();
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
    return 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3';
  };

  return (
    <section id="menu" className="py-24 bg-neutral-900 border-t border-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-2">
            Explore our Flavors
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Our Interactive Menu
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-400">
            Select your favorite items, customize your order, and send it directly via WhatsApp. High hygiene, sizzling taste, and super fast delivery.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-12">
          {/* Categories Horizontal Scroll */}
          <div className="w-full lg:w-auto overflow-x-auto scrollbar-none flex space-x-2.5 pb-2 lg:pb-0 scroll-smooth">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-gradient-to-r from-red-600 to-amber-500 text-white shadow-lg shadow-red-950/45 scale-105'
                    : 'bg-neutral-950 text-gray-400 hover:text-white border border-neutral-850 hover:border-neutral-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="w-full lg:w-80 relative">
            <input
              type="text"
              placeholder="Search dishes (e.g. Tikka, Zinger)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-neutral-950 border border-neutral-850 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 text-sm font-medium transition-all"
            />
            <Search className="w-4 h-4 text-gray-500 absolute left-4.5 top-3.5" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4.5 top-3.5 text-gray-500 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-neutral-950/40 rounded-2xl border border-neutral-850 p-6">
            <p className="text-gray-500 text-sm mb-2">No menu items found matching "{searchQuery}"</p>
            <button
              onClick={() => {
                setActiveCategory('All');
                setSearchQuery('');
              }}
              className="text-xs text-amber-500 hover:underline font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`menu-item-${item.id}`}
                className="bg-neutral-950 rounded-2xl border border-neutral-850 overflow-hidden hover:border-amber-500/20 transition-all duration-300 flex flex-col group relative"
              >
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
                  {item.isChefSpecial && (
                    <span className="bg-red-600/90 text-white font-mono text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1 backdrop-blur-xs">
                      <Flame className="w-3 h-3 fill-white" />
                      Chef Special
                    </span>
                  )}
                  {item.isFeatured && (
                    <span className="bg-amber-500 text-neutral-950 font-mono text-[9px] font-bold px-2 py-1 rounded uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Most Ordered
                    </span>
                  )}
                </div>

                {/* Thumbnail */}
                <div className="relative aspect-4/3 overflow-hidden bg-neutral-900 shrink-0">
                  <img
                    src={getItemImage(item)}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60" />
                </div>

                {/* Card Content */}
                <div className="p-4 flex flex-col flex-grow">
                  <div className="mb-2">
                    <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase block mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-base font-bold text-white tracking-wide group-hover:text-amber-400 transition-colors line-clamp-1">
                      {item.name}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-500 leading-relaxed mb-4 flex-grow line-clamp-2">
                    {item.description || "Freshly cooked to order using healthy, hygienic local ingredients and premium authentic spices."}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-neutral-900 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-sm font-mono text-gray-400 font-medium">Price</span>
                      <span className="text-base sm:text-lg font-bold text-white font-mono">
                        Rs. {item.price}/-
                      </span>
                    </div>

                    {item.isAvailable ? (
                      <button
                        onClick={() => addToCart(item)}
                        className="px-3 py-2 bg-gradient-to-r from-red-600 to-amber-500 text-white rounded-xl text-xs font-bold hover:shadow-lg hover:shadow-red-950/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add To Order
                      </button>
                    ) : (
                      <span className="text-xs text-red-500 font-mono font-medium py-1.5 px-2 bg-red-950/10 border border-red-950/30 rounded-lg">
                        Sold Out
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View Cart Floating Trigger for Mobile (If cart has items and drawer is closed) */}
        {cartItemsCount > 0 && !isCartOpen && (
          <button
            onClick={() => setIsCartOpen(true)}
            className="fixed bottom-24 right-6 z-30 bg-gradient-to-r from-red-600 to-amber-500 text-white py-3 px-5 rounded-full shadow-2xl transition-transform hover:scale-105 flex items-center gap-2.5 md:hidden animate-bounce border border-neutral-950"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="text-sm font-bold">View Order ({cartItemsCount})</span>
            <span className="bg-white/20 text-xs px-2 py-0.5 rounded-full">
              Rs. {cartTotal}/-
            </span>
          </button>
        )}

        {/* Interactive Shopping Cart / Checkout Drawer */}
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
              onClick={() => setIsCartOpen(false)}
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
              <div className="w-screen max-w-md bg-neutral-950 border-l border-neutral-900 flex flex-col shadow-2xl">
                {/* Header */}
                <div className="px-6 py-5 bg-neutral-950 border-b border-neutral-900 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5 text-amber-500" />
                    <h3 className="text-lg font-bold text-white">Your Order Details</h3>
                    <span className="bg-red-600/10 text-red-500 font-bold text-xs px-2 py-0.5 rounded-full">
                      {cartItemsCount}
                    </span>
                  </div>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 text-gray-400 hover:text-white rounded-lg hover:bg-neutral-900"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <ShoppingCart className="w-12 h-12 text-gray-700 mb-4" />
                      <p className="text-gray-400 text-sm font-medium mb-1">Your order is empty</p>
                      <p className="text-gray-600 text-xs max-w-xs">
                        Browse our delicious menu, select your favorite burgers, BBQ, and pizza fries to get started.
                      </p>
                    </div>
                  ) : (
                    <>
                      {/* Cart Items List */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 uppercase tracking-wider font-mono">Selected Items</span>
                          <button
                            onClick={clearCart}
                            className="text-xs text-red-500 hover:text-red-400 font-semibold flex items-center gap-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Clear All
                          </button>
                        </div>
                        
                        <div className="space-y-3 divide-y divide-neutral-900">
                          {cart.map((entry) => (
                            <div key={entry.item.id} className="flex items-center justify-between pt-3 first:pt-0">
                              <div className="max-w-[60%]">
                                <h4 className="text-sm font-bold text-white leading-tight">{entry.item.name}</h4>
                                <span className="text-xs text-amber-500 font-mono">
                                  Rs. {entry.item.price}/- each
                                </span>
                              </div>
                              
                              <div className="flex items-center space-x-3">
                                {/* Quantity Controls */}
                                <div className="flex items-center bg-neutral-900 border border-neutral-850 rounded-lg p-1">
                                  <button
                                    onClick={() => updateQuantity(entry.item.id, -1)}
                                    className="p-1 text-gray-400 hover:text-white transition-colors"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="px-2 text-xs font-bold text-white font-mono">
                                    {entry.quantity}
                                  </span>
                                  <button
                                    onClick={() => updateQuantity(entry.item.id, 1)}
                                    className="p-1 text-gray-400 hover:text-white transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                
                                {/* Remove Single */}
                                <button
                                  onClick={() => removeFromCart(entry.item.id)}
                                  className="text-gray-500 hover:text-red-500 p-1"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Checkout Details Form */}
                      <form onSubmit={handleWhatsAppOrder} className="pt-6 border-t border-neutral-900 space-y-4">
                        <span className="text-xs text-gray-500 uppercase tracking-wider font-mono block">Delivery Info</span>
                        
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs text-gray-400 mb-1 font-medium">Your Name *</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Muhammad Ali"
                              value={checkoutName}
                              onChange={(e) => setCheckoutName(e.target.value)}
                              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 text-sm"
                            />
                          </div>
                          
                          <div>
                            <label className="block text-xs text-gray-400 mb-1 font-medium">Phone Number (WhatsApp preferred) *</label>
                            <input
                              type="tel"
                              required
                              placeholder="e.g. 03459379070"
                              value={checkoutPhone}
                              onChange={(e) => setCheckoutPhone(e.target.value)}
                              className="w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 text-sm"
                            />
                          </div>

                          <div>
                            <label className="block text-xs text-gray-400 mb-1.5 font-medium">Service Type *</label>
                            <div className="grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setCheckoutType('Delivery')}
                                className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all ${
                                  checkoutType === 'Delivery'
                                    ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                                    : 'bg-neutral-900 border-neutral-850 text-gray-400 hover:text-white'
                                }`}
                              >
                                Home Delivery
                              </button>
                              <button
                                type="button"
                                onClick={() => setCheckoutType('Takeaway')}
                                className={`py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider border transition-all ${
                                  checkoutType === 'Takeaway'
                                    ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                                    : 'bg-neutral-900 border-neutral-850 text-gray-400 hover:text-white'
                                }`}
                              >
                                Takeaway / Pickup
                              </button>
                            </div>
                          </div>

                          {checkoutType === 'Delivery' && (
                            <div>
                              <label className="block text-xs text-gray-400 mb-1 font-medium">Delivery Address in Karachi *</label>
                              <textarea
                                required
                                rows={2}
                                placeholder="e.g. House # 12, Block C, Area 51, Liaquatabad, Karachi"
                                value={checkoutAddress}
                                onChange={(e) => setCheckoutAddress(e.target.value)}
                                className="w-full px-3 py-2 bg-neutral-900 border border-neutral-850 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50 text-sm"
                              />
                            </div>
                          )}
                        </div>

                        {/* Order Summary Total */}
                        <div className="pt-4 border-t border-neutral-900 space-y-1.5 font-mono text-xs text-gray-400">
                          <div className="flex justify-between">
                            <span>Subtotal:</span>
                            <span>Rs. {cartTotal}/-</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Delivery Charges:</span>
                            <span className="text-green-500">FREE Delivery</span>
                          </div>
                          <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-neutral-900">
                            <span>Order Total:</span>
                            <span className="text-amber-500 text-base">Rs. {cartTotal}/-</span>
                          </div>
                        </div>

                        {/* Order via WhatsApp Submit Button */}
                        <button
                          type="submit"
                          disabled={isOrdering}
                          className="w-full py-3 bg-gradient-to-r from-[#25D366] to-[#1ebd57] text-white rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-green-950/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
                        >
                          <ShoppingCart className="w-4 h-4" />
                          {isOrdering ? 'Generating Order...' : 'Order via WhatsApp'}
                        </button>
                      </form>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
