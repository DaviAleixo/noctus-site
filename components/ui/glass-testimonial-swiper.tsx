import React, { useState, useRef, useEffect, useCallback, CSSProperties } from 'react';
import { CheckCheck } from 'lucide-react';

export interface Testimonial {
  id: string | number;
  initials: string;
  name: string;
  role: string;
  quote: string;
  tags: { text: string; type: 'featured' | 'default' }[];
  stats: { icon: React.ComponentType<React.SVGProps<SVGSVGElement>>; text: string; }[];
  avatarGradient: string;
}

export interface TestimonialStackProps {
  testimonials: Testimonial[];
  visibleBehind?: number;
}

export const TestimonialStack = ({ testimonials, visibleBehind = 2 }: TestimonialStackProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartRef = useRef(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const totalCards = testimonials.length;

  const navigate = useCallback((newIndex: number) => {
    setActiveIndex((newIndex + totalCards) % totalCards);
  }, [totalCards]);

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent, index: number) => {
    if (index !== activeIndex) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    dragStartRef.current = clientX;
    cardRefs.current[activeIndex]?.classList.add('is-dragging');
  };

  const handleDragMove = useCallback((e: MouseEvent | TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragOffset(clientX - dragStartRef.current);
  }, [isDragging]);

  const handleDragEnd = useCallback(() => {
    if (!isDragging) return;
    cardRefs.current[activeIndex]?.classList.remove('is-dragging');
    if (Math.abs(dragOffset) > 50) {
      navigate(activeIndex + (dragOffset < 0 ? 1 : -1));
    }
    setIsDragging(false);
    setDragOffset(0);
  }, [isDragging, dragOffset, activeIndex, navigate]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleDragMove);
      window.addEventListener('touchmove', handleDragMove);
      window.addEventListener('mouseup', handleDragEnd);
      window.addEventListener('touchend', handleDragEnd);
    }
    return () => {
      window.removeEventListener('mousemove', handleDragMove);
      window.removeEventListener('touchmove', handleDragMove);
      window.removeEventListener('mouseup', handleDragEnd);
      window.removeEventListener('touchend', handleDragEnd);
    };
  }, [isDragging, handleDragMove, handleDragEnd]);
  
  if (!testimonials?.length) return null;

  return (
    <div className="relative w-full max-w-md md:max-w-xl lg:max-w-2xl mx-auto h-[400px] md:h-[450px] flex items-center justify-center cursor-grab active:cursor-grabbing">
      {testimonials.map((testimonial, index) => {
        const isActive = index === activeIndex;
        const displayOrder = (index - activeIndex + totalCards) % totalCards;

        const style: CSSProperties = {
          position: 'absolute',
          transition: isDragging && isActive ? 'none' : 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          width: '100%',
        };

        if (displayOrder === 0) { 
          style.transform = `translateX(${dragOffset}px)`;
          style.opacity = 1;
          style.zIndex = totalCards;
        } else if (displayOrder <= visibleBehind) { 
          const scale = 1 - 0.05 * displayOrder;
          const translateY = -2 * displayOrder; 
          style.transform = `scale(${scale}) translateY(${translateY}rem)`;
          style.opacity = 1 - 0.2 * displayOrder;
          style.zIndex = totalCards - displayOrder;
        } else { 
          style.transform = 'scale(0.8) translateY(-4rem)';
          style.opacity = 0;
          style.zIndex = 0;
        }
          
        return (
          <div
            ref={el => { cardRefs.current[index] = el; }}
            key={testimonial.id}
            className="w-full absolute left-0 will-change-transform"
            style={style}
            onMouseDown={(e) => handleDragStart(e, index)}
            onTouchStart={(e) => handleDragStart(e, index)}
          >
            {/* WhatsApp-like Message Bubble */}
            <div className="relative bg-neutral-900/80 backdrop-blur-xl border border-white/5 p-4 md:p-8 shadow-2xl rounded-2xl rounded-tl-sm mx-4">
              
              {/* WhatsApp Tail (top left) */}
              <div 
                className="absolute top-0 -left-2 md:-left-3 w-2 md:w-3 h-3 md:h-4 bg-neutral-900/80 backdrop-blur-xl border-t border-l border-white/5" 
                style={{ clipPath: 'polygon(100% 0, 0 0, 100% 100%)' }} 
              />
              
              {/* Message Header */}
              <div className="flex items-center gap-2 mb-2 md:mb-3">
                <span className="text-primary font-semibold text-[15px] md:text-[18px]">{testimonial.name}</span>
                <span className="text-neutral-500 text-xs md:text-sm">~ {testimonial.role}</span>
              </div>
              
              {/* Message Body */}
              <p className="text-neutral-200 text-[15px] md:text-[18px] leading-relaxed md:leading-loose mb-2 md:mb-4">
                {testimonial.quote}
              </p>
              
              {/* Message Footer (Tags and Read Status) */}
              <div className="flex justify-between items-end mt-3 md:mt-4">
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {testimonial.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className={`text-[10px] md:text-xs px-1.5 md:px-2.5 py-0.5 md:py-1 rounded ${tag.type === 'featured' ? 'bg-primary/20 text-primary' : 'bg-white/5 text-neutral-400'}`}
                    >
                      {tag.text}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1 md:gap-1.5 pl-4 text-[11px] md:text-sm text-neutral-400 shrink-0">
                  <span>{testimonial.stats[0]?.text || "14:32"}</span>
                  <CheckCheck className="w-4 h-4 md:w-5 md:h-5 text-primary" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
      
      {/* Pagination dots */}
      <div className="flex gap-2 justify-center absolute -bottom-12 left-0 right-0">
        {testimonials.map((_, index) => (
          <button 
            key={index} 
            aria-label={`Go to testimonial ${index + 1}`} 
            onClick={() => navigate(index)} 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${activeIndex === index ? 'bg-primary w-4' : 'bg-neutral-700'}`} 
          />
        ))}
      </div>
    </div>
  );
};
