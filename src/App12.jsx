import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// import './styles.css';
// import video from './assets/l4.'

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const containerRef = useRef(null);
  const textMaskRef = useRef(null);

  useEffect(() => {
    gsap.set(textMaskRef.current, { scale: 20, autoAlpha: 0 }); // Start Huge + Hidden

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=2000',
        scrub: true,
        pin: true,
        markers: true, // Remove in production
      },
    });

    // On scroll, fade in & scale down to 1
    tl.to(textMaskRef.current, {
      autoAlpha: 1, // Fade In when trigger starts
      duration: 0.1,
    }).to(textMaskRef.current, {
      scale: 1, // Scale Down
      ease: 'power2.out',
    });

    return () => {
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div>
      {/* Spacer Before */}
      <div className="spacer">
        <h1>Scroll Down 👇</h1>
      </div>

      {/* Masked Video Section */}
      <section ref={containerRef} className="mask-container">
        <video
          src="https://cdn.coverr.co/videos/coverr-aerial-footage-of-forest-1628/1080p.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="mask-text" ref={textMaskRef}>
          M4
        </div>
      </section>

      {/* Spacer After */}
      <div className="spacer"></div>
    </div>
  );
}
