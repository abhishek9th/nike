import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';

interface ContentSectionProps {
  id: string;
  heading: string;
  text: string;
  direction: 'left' | 'right';
  children?: React.ReactNode;
}

const ContentSection = ({ id, heading, text, direction, children }: ContentSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);

          if (sectionRef.current) {
            animate(sectionRef.current, {
              opacity: [0, 1],
              translateX: [direction === 'right' ? 100 : -100, 0],
              duration: 1200,
              easing: 'out-expo',
            });
          }
        }
      },
      {
        threshold: 0.2,
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [direction, isVisible]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="min-h-[60vh] flex items-center justify-center px-6 py-12 opacity-0"
    >
      <div className="max-w-4xl mx-auto w-full">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600 via-orange-500 via-yellow-400 to-red-600 rounded-lg opacity-0 group-hover:opacity-100 blur lightning-border transition-opacity duration-500" />
          <div className="relative border-2 border-white/10 group-hover:border-red-500 rounded-lg p-8 md:p-12 bg-black/90 backdrop-blur-sm transition-all duration-500">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-tight">
                {heading}
              </h2>
              <div className="w-20 h-1 bg-red-600 group-hover:w-32 transition-all duration-500" />
              <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
                {text}
              </p>
              {children && <div className="mt-8">{children}</div>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
