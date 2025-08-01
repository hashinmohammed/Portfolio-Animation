import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function App() {
  const sectionRef = useRef(null);
  const contentRefs = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Set initial states for all content elements
    gsap.set(contentRefs.current, { opacity: 0, y: 100 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=4000',
        pin: true,
        scrub: 1,
        markers: true,
      },
    });

    contentRefs.current.forEach((el, index) => {
      if (el) {
        // Animate in
        tl.to(el, { opacity: 1, y: 0, duration: 1 }, index * 1.5);
        
        // Animate out (except for the last element)
        if (index !== contentRefs.current.length - 1) {
          tl.to(el, { opacity: 0, y: -100, duration: 1 }, index * 1.5 + 1.2);
        }
      }
    });

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div>
      {/* Spacer before */}
      <div style={{ height: '100vh', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Scroll Down for Scroll Story Animation 👇</h1>
      </div>

      {/* Scroll Story Section */}
      <section ref={sectionRef} style={{ height: '100vh', position: 'relative', background: '#111', color: '#fff' }}>
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {[1, 2, 3, 4].map((step, idx) => (
            <div
              key={idx}
              ref={el => (contentRefs.current[idx] = el)}
              style={{ position: 'absolute', textAlign: 'center' }}
            >
              <img
                src={
                  step === 1 ? 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80'  :
                  step === 2 ? 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?auto=format&fit=crop&w=800&q=80' :
                  step === 3 ? 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=800&q=80' :
                  'https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=800&q=80'
                }
                alt={`Step ${step}`}
                style={{ marginBottom: '20px', borderRadius: '10px', width: '400px', height: '300px', objectFit: 'cover' }}
              />
              <h2>Step {step} Title</h2>
              <p>This is a description for Step {step} in the scroll story.</p>
            </div>
          ))}
        </div>
      </section>

      {/* Spacer after */}
      <div style={{ height: '100vh', background: '#ddd' }}></div>
    </div>
  );
}
