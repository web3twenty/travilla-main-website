import React, { useRef, useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { promotionsData, Promotion } from '../data/promotionsData';

interface ExclusiveOffersProps {
  onNavigate: (page: string) => void;
}

export default function ExclusiveOffers({ onNavigate }: ExclusiveOffersProps) {
  const [activeDot, setActiveDot] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    if (maxScroll <= 0) return;
    const percentage = scrollLeft / maxScroll;
    const dotIndex = Math.min(4, Math.max(0, Math.round(percentage * 4)));
    setActiveDot(dotIndex);
  };

  const handleDotClick = (dotIndex: number) => {
    if (!containerRef.current) return;
    const { scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    const targetScroll = (dotIndex / 4) * maxScroll;
    containerRef.current.scrollTo({
      left: targetScroll,
      behavior: 'smooth',
    });
    setActiveDot(dotIndex);
  };

  // Auto-sliding effect
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (!containerRef.current) return;
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      const maxScroll = scrollWidth - clientWidth;
      if (maxScroll <= 0) return;

      let nextScroll = scrollLeft + clientWidth * 0.85;
      if (nextScroll >= maxScroll - 10) {
        nextScroll = 0; // Loop back to start
      }
      containerRef.current.scrollTo({
        left: nextScroll,
        behavior: 'smooth',
      });
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <div className="w-full py-2 sm:py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & View All */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <h2 className="text-xl md:text-2xl font-black text-[#0f2d59] tracking-tight">
              Exclusive Offers & Promotions
            </h2>
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <button
            onClick={() => onNavigate('promotions')}
            className="text-xs font-bold text-emerald-600 hover:text-emerald-700 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>সব অফার দেখুন ({promotionsData.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Horizontal Slider Container */}
        <div 
          ref={containerRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="flex gap-5 overflow-x-auto pb-4 pt-2 px-1 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {promotionsData.map((offer) => (
            <div
              key={offer.id}
              onClick={() => onNavigate(`promotion-${offer.id}`)}
              className="flex-none w-[88vw] sm:w-[45vw] lg:w-[31.5vw] snap-center rounded-2xl relative overflow-hidden bg-slate-900 shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer h-[220px] group border border-slate-100"
            >
              {/* Background Banner Image which hides on hover */}
              <img
                src={offer.imageUrl}
                alt={offer.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:opacity-0 group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
              />

              {/* Gradient overlay for banner text readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent group-hover:opacity-0 transition-opacity duration-300" />

              {/* Corner Badge */}
              <div className="absolute top-3 right-3 z-20">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-wider uppercase shadow-md ${
                  offer.badge === 'Hot Deal' ? 'bg-red-500 text-white' :
                  offer.badge === 'Student Special' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {offer.badge}
                </span>
              </div>

              {/* Initial Title Overlay (visible when NOT hovered) */}
              <div className="absolute bottom-0 inset-x-0 p-5 z-20 text-white group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  {offer.banglaSubtitle || offer.subtitle}
                </span>
                <h3 className="text-[17px] sm:text-[19px] font-extrabold tracking-tight leading-snug drop-shadow-sm line-clamp-1">
                  {offer.banglaTitle || offer.title}
                </h3>
              </div>

              {/* Hover Content (Visible ONLY on hover - image hides and this shows title + short description) */}
              <div className="absolute inset-0 bg-slate-900/95 p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 space-y-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                  offer.badge === 'Hot Deal' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                  offer.badge === 'Student Special' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                  'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                }`}>
                  {offer.badge}
                </span>
                <h3 className="text-base font-extrabold text-white tracking-tight leading-snug line-clamp-1">
                  {offer.banglaTitle || offer.title}
                </h3>
                <p className="text-xs text-slate-300 font-sans leading-relaxed max-w-xs line-clamp-2">
                  {offer.shortDescription}
                </p>
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 group-hover:underline">
                    <span>বিস্তারিত দেখুন (Read Details)</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dots Pagination - 5 dots centered */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {[0, 1, 2, 3, 4].map((index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                activeDot === index 
                  ? 'w-3 h-3 bg-white border-[3px] border-emerald-500 ring-1 ring-emerald-500/30 shadow-md' 
                  : 'w-2 h-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
