// timeline + scrolltrigger
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function App() {
  const sectionRef = useRef(null);
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);
  const box3Ref = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Set initial state for all boxes
    gsap.set([box1Ref.current, box2Ref.current, box3Ref.current], {
      opacity: 0,
    });
    gsap.set(box1Ref.current, { y: 100 });
    gsap.set(box2Ref.current, { x: -200 });
    gsap.set(box3Ref.current, { scale: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=2000',  // Length of scroll to control timeline
        scrub: 1,        // Smooth tie to scroll position
        pin: true,       // Pinned section
        markers: true,   // Debug markers
      },
    });

    // Use .to() animations for proper bidirectional scrolling
    tl.to(box1Ref.current, { opacity: 1, y: 0, duration: 1 })
      .to(box2Ref.current, { opacity: 1, x: 0, duration: 1 }, "-=0.5")
      .to(box3Ref.current, { opacity: 1, scale: 1, duration: 1 }, "-=0.5");

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };

  }, []);

  return (
    <div>
      {/* Spacer before */}
      <div style={{ height: '100vh', background: '#f0f0f0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <h1>Scroll Down to Trigger Timeline 👇</h1>
      </div>

      {/* ScrollTrigger Timeline Section */}
      <section ref={sectionRef} style={{ height: '100vh', position: 'relative', background: '#222', color: '#fff' }}>
        <div style={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '50px' }}>
          <div ref={box1Ref} style={{ width: '100px', height: '100px', background: '#ff6f61' }}>Box 1</div>
          <div ref={box2Ref} style={{ width: '100px', height: '100px', background: '#6a89cc' }}>Box 2</div>
          <div ref={box3Ref} style={{ width: '100px', height: '100px', background: '#60c5ba' }}>Box 3</div>
        </div>
      </section>

      {/* Spacer after */}
      <div style={{ height: '100vh', background: '#ddd' }}></div>
    </div>
  );
}
