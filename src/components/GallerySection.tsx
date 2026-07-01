import { useState, MouseEvent } from 'react';
import { IMAGES } from '../assets';
import { Eye, X, ZoomIn, ArrowLeft, ArrowRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  type: 'food' | 'ambiance' | 'menu';
  src: string;
  title: string;
  caption: string;
}

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'food' | 'ambiance' | 'menu'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 'gal-1',
      type: 'food',
      src: IMAGES.bbqDish,
      title: 'Signature Behari Tikka',
      caption: 'Karachi-style spicy, melt-in-your-mouth charcoal grilled chicken tikka.',
    },
    {
      id: 'gal-2',
      type: 'food',
      src: IMAGES.zingerBurger,
      title: 'Crispy Zinger Burger',
      caption: 'Golden-fried crispy double chicken breast, dripping with spicy mayo and cheese.',
    },
    {
      id: 'gal-3',
      type: 'food',
      src: IMAGES.pizzaFries,
      title: 'Hot Pizza Fries',
      caption: 'Oven-baked fries layered with pizza sauces, chicken boti, jalapeños and mozzarella.',
    },
    {
      id: 'gal-4',
      type: 'ambiance',
      src: IMAGES.ambiance,
      title: 'Cozy Dining Section',
      caption: 'Clean, comfortable family-friendly dining partitions with warm amber lighting.',
    },
    {
      id: 'gal-5',
      type: 'menu',
      src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60',
      title: 'Barbecue & Rolls Menu Card',
      caption: 'Classic printed sheet for tikka plate, seekh kabab, and paratha rolls.',
    },
    {
      id: 'gal-6',
      type: 'menu',
      src: 'https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?w=800&auto=format&fit=crop&q=60',
      title: 'Burgers & Broast Menu Card',
      caption: 'Broast leg/chest details and crispy double burgers catalog.',
    },
    {
      id: 'gal-7',
      type: 'menu',
      src: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?w=800&auto=format&fit=crop&q=60',
      title: 'Chinese Food & Fried Rice',
      caption: 'Egg fried rice, Chowmein noodles, and Singaporean platters menu.',
    },
    {
      id: 'gal-8',
      type: 'menu',
      src: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=60',
      title: 'Fajita Pizza & Pasta Menu',
      caption: 'Small, Regular, and Large special pizza crust listings.',
    },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeFilter === 'all' || item.type === activeFilter
  );

  const handlePrev = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        lightboxIndex === 0 ? filteredItems.length - 1 : lightboxIndex - 1
      );
    }
  };

  const handleNext = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        lightboxIndex === filteredItems.length - 1 ? 0 : lightboxIndex + 1
      );
    }
  };

  return (
    <section id="gallery" className="py-24 bg-neutral-900 border-t border-neutral-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase block mb-2">
            Visual Ambiance & Food
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Our Gallery & Menus
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-red-600 to-amber-500 mx-auto rounded-full mb-4" />
          <p className="text-sm sm:text-base text-gray-400">
            Click on any photo or menu sheet to enlarge. Browse our hygienic kitchen, seating layout, and original printed menu catalog.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center space-x-2.5 mb-12 overflow-x-auto pb-2">
          {[
            { id: 'all', label: 'All Photos' },
            { id: 'food', label: 'Food Items' },
            { id: 'ambiance', label: 'Ambiance' },
            { id: 'menu', label: 'Menu Cards' },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id as any)}
              className={`px-4.5 py-2 rounded-full text-xs font-semibold tracking-wide uppercase whitespace-nowrap transition-all duration-200 cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-amber-500 text-neutral-950 shadow-md shadow-amber-500/10'
                  : 'bg-neutral-950 text-gray-400 hover:text-white border border-neutral-850'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(index)}
              className="bg-neutral-950 border border-neutral-850 rounded-2xl overflow-hidden hover:border-amber-500/20 transition-all duration-350 cursor-pointer group relative shadow-lg"
            >
              {/* Image box */}
              <div className="aspect-square relative overflow-hidden bg-neutral-900">
                <img
                  src={item.src}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Overlay Hover details */}
                <div className="absolute inset-0 bg-neutral-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <ZoomIn className="w-6 h-6 text-amber-500 mb-3 block transform -translate-y-2 group-hover:translate-y-0 transition-transform duration-350" />
                  <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase block mb-1">
                    {item.type}
                  </span>
                  <h4 className="text-sm font-bold text-white mb-1 tracking-wide leading-tight">{item.title}</h4>
                  <p className="text-[11px] text-gray-400 leading-snug line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 animate-fade-in"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Close button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 bg-neutral-900/60 border border-neutral-850 text-white hover:text-amber-500 rounded-full cursor-pointer transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left controller */}
            <button
              onClick={handlePrev}
              className="absolute left-4 p-3 bg-neutral-900/60 border border-neutral-850 text-white hover:text-amber-500 rounded-full cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            {/* Image display */}
            <div
              className="max-w-4xl max-h-[70vh] flex items-center justify-center overflow-hidden rounded-2xl relative shadow-2xl border border-neutral-850"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={filteredItems[lightboxIndex].src}
                alt={filteredItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[70vh] object-contain"
              />
            </div>

            {/* Right controller */}
            <button
              onClick={handleNext}
              className="absolute right-4 p-3 bg-neutral-900/60 border border-neutral-850 text-white hover:text-amber-500 rounded-full cursor-pointer transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Caption Card */}
            <div
              className="mt-6 bg-neutral-950 border border-neutral-850 p-5 rounded-2xl max-w-xl w-full text-center shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-[10px] text-amber-500 font-mono tracking-widest uppercase block mb-1">
                {filteredItems[lightboxIndex].type}
              </span>
              <h3 className="font-serif text-lg font-bold text-white mb-2">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed">
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
