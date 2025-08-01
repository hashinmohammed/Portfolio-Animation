import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import video1 from './assets/video1.mp4'
import video2 from './assets/video2.mp4'


gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const videoSectionRef = useRef(null);
  const textMaskRef = useRef(null);
  const videoRef = useRef(null);
  const video2Ref = useRef(null);
  const leftTextRef = useRef(null);
  const rightTextRef = useRef(null);

  useEffect(() => {
    // Debug: Check if video element exists
    console.log('Video ref:', videoRef.current);
    console.log('Video src:', video1);
    
    // Start video immediately
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log('Video autoplay blocked:', e));
    }

    // Video Mask Animation - CREATIVE starts visible
    gsap.set(textMaskRef.current, { 
      scale: 1, 
      autoAlpha: 1,
      transformOrigin: "center center"
    });

    // Set initial positions for left and right texts
    gsap.set(leftTextRef.current, {
      x: -window.innerWidth,
      autoAlpha: 0
    });
    
    gsap.set(rightTextRef.current, {
      x: window.innerWidth,
      autoAlpha: 0
    });

    let newTextsAnimated = false;

    const videoTl = gsap.timeline({
      scrollTrigger: {
        trigger: videoSectionRef.current,
        start: 'top top',
        end: '+=3000',
        scrub: 1,
        pin: true,
        onUpdate: (self) => {
          // Control video switching based on animation progress
          const progress = self.progress;
          
          if (progress < 0.6) {
            // First phase: video1 plays during initial scaling
            if (videoRef.current && video2Ref.current) {
              videoRef.current.style.opacity = '1';
              video2Ref.current.style.opacity = '0';
              if (videoRef.current.duration) {
                videoRef.current.currentTime = (progress / 0.6) * videoRef.current.duration;
              }
            }
            
            // Hide left and right texts much earlier when scrolling back (at 75% instead of 60%)
            if (newTextsAnimated && progress < 0.75) {
              gsap.to(leftTextRef.current, {
                x: -window.innerWidth,
                autoAlpha: 0,
                duration: 0.6,
                ease: 'power3.in'
              });
              
              gsap.to(rightTextRef.current, {
                x: window.innerWidth,
                autoAlpha: 0,
                duration: 0.1,
                ease: 'power3.in'
              });
              
              newTextsAnimated = false;
            }
            
          } else {
            // Second phase: video2 plays after scaling finishes
            if (videoRef.current && video2Ref.current) {
              videoRef.current.style.opacity = '0';
              video2Ref.current.style.opacity = '1';
              if (!video2Ref.current.currentTime || video2Ref.current.currentTime === 0) {
                video2Ref.current.play().catch(e => console.log('Video2 autoplay blocked:', e));
              }
            }
            
            // Animate new texts from left and right when video2 starts
            if (!newTextsAnimated && progress >= 0.6) {
              newTextsAnimated = true;
              
              // Animate left text from left
              gsap.to(leftTextRef.current, {
                x: 0,
                autoAlpha: 1,
                duration: 1.5,
                ease: 'power3.out'
              });
              
              // Animate right text from right
              gsap.to(rightTextRef.current, {
                x: 0,
                autoAlpha: 1,
                duration: 1.5,
                ease: 'power3.out',
                delay: 0.3
              });
            }
          }
        }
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
      });

    return () => {
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div className="relative bg-black text-white overflow-x-hidden min-h-screen">
      {/* Video Mask Section - CREATIVE */}
      <section ref={videoSectionRef} className="relative h-screen overflow-hidden flex items-center justify-center bg-red-500">
        {/* First video - plays during initial animation */}
        <video
          ref={videoRef}
          src={video1}
          muted
          playsInline
          onLoadedData={() => console.log('Video1 loaded successfully')}
          onError={(e) => console.error('Video1 error:', e)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          style={{ zIndex: 1 }}
        />
        
        {/* Second video - plays after scaling finishes */}
        <video
          ref={video2Ref}
          src={video2}
          muted
          loop
          playsInline
          onLoadedData={() => console.log('Video2 loaded successfully')}
          onError={(e) => console.error('Video2 error:', e)}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
          style={{ zIndex: 1, opacity: 0 }}
        />
        
        <div 
          className="relative text-white pointer-events-none whitespace-nowrap font-black tracking-wide"
          style={{ 
            fontSize: '15vw', 
            zIndex: 10,
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 900,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            lineHeight: '0.85',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)'
          }}
          ref={textMaskRef}
        >
          CREATIVE
        </div>

        {/* Left Text - slides in from left */}
        <div 
          className="absolute top-1/4 left-0 text-white pointer-events-none font-black tracking-wide"
          style={{ 
            fontSize: '15vw', 
            zIndex: 10,
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 900,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            lineHeight: '0.85',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)'
          }}
          ref={leftTextRef}
        >
          DESIGN
        </div>

        {/* Right Text - slides in from right */}
        <div 
          className="absolute bottom-1/4 right-0 text-white pointer-events-none font-black tracking-wide"
          style={{ 
            fontSize: '15vw', 
            zIndex: 10,
            fontFamily: "'Roboto', sans-serif",
            fontWeight: 900,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            lineHeight: '0.85',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.7)',
            WebkitTextStroke: '1px rgba(255, 255, 255, 0.1)'
          }}
          ref={rightTextRef}
        >
          STUDIO
        </div>
      </section>
    </div>
  );
}
