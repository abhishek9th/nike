import { useState, useEffect } from 'react';
import { animate } from 'animejs';

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'origin', label: 'Origin' },
    { id: 'air-jordan', label: 'Air Jordan' },
    { id: 'innovation', label: 'Innovation' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'unique', label: 'What Makes Nike Unique' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    animate(e.currentTarget, {
      scale: 1.1,
      duration: 300,
      easing: 'out-expo',
    });

    const underline = e.currentTarget.querySelector('.underline');
    if (underline) {
      animate(underline, {
        scaleX: [0, 1],
        duration: 400,
        easing: 'out-expo',
      });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLButtonElement>) => {
    animate(e.currentTarget, {
      scale: 1,
      duration: 300,
      easing: 'out-expo',
    });

    const underline = e.currentTarget.querySelector('.underline');
    if (underline && !e.currentTarget.classList.contains('active')) {
      animate(underline, {
        scaleX: 0,
        duration: 400,
        easing: 'out-expo',
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tight">
            <span className="text-white">NIKE</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleMenuClick(item.id)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`relative text-white/80 hover:text-white transition-colors font-medium tracking-wide ${
                  activeSection === item.id ? 'active text-white' : ''
                }`}
              >
                {item.label}
                <div
                  className="underline absolute bottom-[-4px] left-0 w-full h-[2px] bg-red-600 origin-left"
                  style={{
                    transform: activeSection === item.id ? 'scaleX(1)' : 'scaleX(0)',
                  }}
                />
              </button>
            ))}
          </div>

          <button className="md:hidden text-white">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
