
// Lottie Animation With GSAP
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import lottie from 'lottie-web';
import animationData from './assets/animation.json'; // ✅ Import your Lottie JSON

export default function App() {
  const lottieContainer = useRef(null);
  const lottieInstance = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // 🟢 Initialize Lottie Animation
    lottieInstance.current = lottie.loadAnimation({
      container: lottieContainer.current,
      renderer: 'svg',
      loop: false, // We'll control manually
      autoplay: false,
      animationData: animationData,
    });

    // 🟢 ScrollTrigger to control Lottie frames
    ScrollTrigger.create({
      trigger: lottieContainer.current,
      start: 'top center',
      end: '+=1000',
      scrub: true,
      pin: true,
      markers: true,
      onUpdate: (self) => {
        const frame = self.progress * lottieInstance.current.totalFrames;
        lottieInstance.current.goToAndStop(frame, true);
      },
    });

    // 🟢 Cleanup on unmount
    return () => {
      ScrollTrigger.killAll();
      lottieInstance.current.destroy();
    };
  }, []);

  return (
    <div>
      {/* Spacer before */}
      <div style={{ height: '100vh', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Scroll Down to Play Lottie Animation ⬇️</h1>
      </div>

      {/* Lottie Animation Section */}
      <section style={{ height: '100vh', position: 'relative' }}>
        <div ref={lottieContainer} style={{ width: '500px', height: '500px', margin: '0 auto' }}></div>
      </section>

      {/* Spacer after */}
      <div style={{ height: '100vh', background: '#ddd' }}></div>
    </div>
  );
}
