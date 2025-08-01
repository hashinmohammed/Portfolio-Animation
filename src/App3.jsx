// Horizontal Scrolling


import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function App() {
  const horizontalSection = useRef(null);
  const panelsContainer = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Ensure DOM is ready and elements are properly sized
    const initAnimation = () => {
      if (!horizontalSection.current || !panelsContainer.current) return;

      let panels = gsap.utils.toArray('.panel');
      
      // Clear any existing ScrollTrigger instances
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());

      // Wait for images and other assets to load, then initialize
      const observer = new ResizeObserver(() => {
        ScrollTrigger.refresh();
      });

      observer.observe(horizontalSection.current);

      // Wait for next frame to ensure proper sizing
      requestAnimationFrame(() => {
        gsap.to(panelsContainer.current, {
          xPercent: -100 * (panels.length - 1),
          ease: 'none',
          scrollTrigger: {
            trigger: horizontalSection.current,
            pin: true,
            scrub: 1,
            end: () => `+=${horizontalSection.current.offsetWidth}`,
            refreshPriority: -1,
            invalidateOnRefresh: true,
            onRefresh: self => {
              // Force recalculation of the end value
              self.vars.end = `+=${horizontalSection.current.offsetWidth}`;
            }
          },
        });
      });

      return observer;
    };

    // Initialize after DOM is ready
    let observer;
    const timer = setTimeout(() => {
      observer = initAnimation();
    }, 100);

    // Handle window resize for better responsiveness
    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener('resize', handleResize);

    // Cleanup function
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (observer) observer.disconnect();
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div>
      {/* Spacer before */}
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f0f0f0' }}>
        <h1>Scroll down for Horizontal Scroll 👇</h1>
      </div>

      {/* Horizontal Scroll Section */}
      <section
        ref={horizontalSection}
        style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}
      >
        <div
          ref={panelsContainer}
          style={{
            display: 'flex',
            height: '100%',
            width: `${100 * 4}%`, // Assuming 4 panels
          }}
        >
          <div className="panel" style={{ flex: '0 0 100%', background: '#8ec5fc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h2>Panel 1</h2>
          </div>
          <div className="panel" style={{ flex: '0 0 100%', background: '#e0c3fc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h2>Panel 2</h2>
          </div>
          <div className="panel" style={{ flex: '0 0 100%', background: '#fbc2eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h2>Panel 3</h2>
          </div>
          <div className="panel" style={{ flex: '0 0 100%', background: '#a18cd1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <h2>Panel 4</h2>
          </div>
        </div>
      </section>

      {/* Spacer after */}
      <div style={{ height: '100vh', background: '#ddd' }}></div>
    </div>
  );
}

export default App;