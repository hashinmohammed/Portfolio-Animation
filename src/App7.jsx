// video on scroll

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
// ✅ Correct
import video from './assets/l4.mp4';

export default function App() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const video = videoRef.current;
    const section = sectionRef.current;

    if (!video || !section || !duration) return;

    const updateVideoTime = (self) => {
      if (video && duration) {
        video.currentTime = self.progress * duration;
      }
    };

    const scrollTriggerInstance = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: '+=3000',
      pin: true,
      scrub: true,
      markers: true,
      onUpdate: updateVideoTime,
    });

    // Cleanup function
    return () => {
      if (scrollTriggerInstance) {
        scrollTriggerInstance.kill();
      }
    };
  }, [duration]);

  // Cleanup on component unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div>
      {/* Spacer before */}
      <div style={{ height: '100vh', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Scroll Down to Control Video 🎥</h1>
      </div>

      {/* Scroll-Synced Video Section */}
      <section ref={sectionRef} style={{ height: '100vh', position: 'relative', background: '#000' }}>
        <video
          ref={videoRef}
          src={video}
          muted
          playsInline
          preload="auto"
          onLoadedMetadata={(e) => setDuration(e.target.duration)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </section>

      {/* Spacer after */}
      <div style={{ height: '100vh', background: '#ddd' }}></div>
    </div>
  );
}
