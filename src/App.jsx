import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './portfolio.css';
import video from './assets/l4.mp4'

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const videoSectionRef = useRef(null);
  const textMaskRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    // Video Mask Animation - CREATIVE starts visible
    gsap.set(textMaskRef.current, { 
      scale: 1, 
      autoAlpha: 1,
      transformOrigin: "center center"
    });

    const videoTl = gsap.timeline({
      scrollTrigger: {
        trigger: videoSectionRef.current,
        start: 'top top',
        end: '+=3000',
        scrub: 1,
        pin: true,
      },
    });

    videoTl
      .to(textMaskRef.current, {
        scale: 15,
        ease: 'power2.out',
      })
      .to(textMaskRef.current, {
        rotation: 360,
        ease: 'none',
        duration: 0.8,
      })
      .to(textMaskRef.current, {
        scale: 40,
        autoAlpha: 0,
        ease: 'power2.in',
        onComplete: () => {
          // Start playing the video after scaling is done
          if (videoRef.current) {
            videoRef.current.play();
          }
        }
      });

    return () => {
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div className="app">
      {/* Video Mask Section - CREATIVE */}
      <section ref={videoSectionRef} className="video-section">
        <video
          ref={videoRef}
          src={video}
          muted
          loop
          playsInline
          className="background-video"
        />
        <div className="video-overlay"></div>
        <div className="mask-text" ref={textMaskRef}>
          CREATIVE
        </div>
      </section>
    </div>
  );
}
