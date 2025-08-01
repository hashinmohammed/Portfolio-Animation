
// text reveal animation
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function TextRevealScroll() {
  const sectionRef = useRef(null);
  const textRefs = useRef([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Ensure all refs are populated
    if (textRefs.current.length === 3) {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;

    gsap.registerPlugin(ScrollTrigger);

    const triggers = [];

    textRefs.current.forEach((el, index) => {
      if (!el) return;

      // Create individual ScrollTrigger for each element
      const trigger = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: true,
        onUpdate: (self) => {
          // Stagger the animation for each line
          const delay = index * 0.2;
          const adjustedProgress = Math.max(0, (self.progress - delay) / (1 - delay));
          const yPercent = (1 - adjustedProgress) * 100;
          el.style.transform = `translateY(${yPercent}%)`;
        },
      });

      triggers.push(trigger);
    });

    return () => {
      triggers.forEach(trigger => trigger.kill());
    };
  }, [isReady]);

  const addToRefs = (el) => {
    if (el && !textRefs.current.includes(el)) {
      textRefs.current.push(el);
    }
  };

  return (
    <section
      ref={sectionRef}
      style={{
        height: '200vh',
        background: '#111',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: '4rem',
      }}
    >
      {/* Text Lines */}
      {['Innovate.', 'Inspire.', 'Create.'].map((text, index) => (
        <div
          key={index}
          style={{ overflow: 'hidden', margin: '20px 0' }}
        >
          <div
            ref={addToRefs}
            style={{ transform: 'translateY(100%)' }}
          >
            {text}
          </div>
        </div>
      ))}
    </section>
  );
}
