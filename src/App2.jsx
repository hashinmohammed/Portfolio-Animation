import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function App() {
  const pinSectionRef = useRef(null); // Reference to the section that will be pinned
  const headingRef = useRef(null);    // Reference to the heading text to animate
  const [isImageLoaded, setIsImageLoaded] = useState(false); // To ensure image is loaded before animating

  useEffect(() => {
    // Preloading the background image
    const img = new Image();
    img.src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80';
    img.onload = () => {
      setIsImageLoaded(true); // Once loaded, we update state to render section
    };
  }, []);

  useEffect(() => {
    if (isImageLoaded) {
      gsap.registerPlugin(ScrollTrigger); // Register ScrollTrigger Plugin (must for Vite)

      // --- PINNING SECTION ---
      ScrollTrigger.create({
        trigger: pinSectionRef.current,   // The element that will trigger pinning (section)
        start: 'top top',                 // When section top reaches viewport top (other options: 'top 80%', 'center center')
        end: '+=1000',                    // Pin until 1000px of scroll happens (other formats: 'bottom top', '+=500', 'bottom center')
        pin: true,                        // Enables pinning effect (sticky-like behavior)
        markers: false,                   // Set to true to debug scroll start & end positions visually
        scrub: true,                      // Syncs animation progress with scroll (other: scrub: 1 for smoothing lag)
        // toggleActions: 'play pause resume reset'  // (Optional) Control how animation reacts (scroll in, scroll out)
      });

      // --- ANIMATING HEADING WHILE SECTION IS PINNED ---
      gsap.to(headingRef.current, {
        // x: 300, // Moves heading 300px to right (horizontal movement)
        // y: 100, // Moves heading 100px down (vertical movement)
        scale: 10, // Scales heading 10x larger (Other values: 1.5 = 150%, 0.5 = shrink to 50%)

        opacity: 0.2, // (Optional) Fade out to 20% visible (range: 0 to 1)

        rotate: 45, // (Optional) Rotate heading by 45 degrees

        scrollTrigger: {
          trigger: pinSectionRef.current, // Element that triggers this animation (our pinned section)
          start: 'top top',               // When section top reaches viewport top
          end: '+=1000',                  // Animate till 1000px scroll (same as pin duration)
          scrub: true,                    // Smooth scroll sync (other option: scrub: 1)
          // toggleActions: 'play none none reverse', // (Optional) Controls play/pause on enter/leave
          // markers: true, // (Optional) For debugging this specific animation
        },
      });
    }
  }, [isImageLoaded]);

  // If image is not loaded yet, show loading screen
  if (!isImageLoaded) {
    return (
      <div style={{ height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '2rem' }}>
        Loading...
      </div>
    );
  }

  return (
    <div>
      {/* Spacer before pinned section */}
      <div style={{ height: '150vh', backgroundColor: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <h1>Scroll down to see Parallax Pinning 👇</h1>
      </div>

      {/* Pinned Section with Background Image */}
      <section
        ref={pinSectionRef}
        style={{
          height: '100vh',
          backgroundImage: 'url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1500&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow:'hidden'
        }}
      >
        {/* Overlay Tint for Better Readability */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.4)', // Dark transparent overlay (change color for different tint)
          zIndex: 1,
        }}></div>

        {/* Heading Text to Animate */}
        <h1
          ref={headingRef}
          style={{
            color: '#fff',
            fontSize: '3rem',
            zIndex: 2,
            position: 'relative',
            letterSpacing: '2px',
            textShadow: '2px 2px 5px rgba(0,0,0,0.5)',
          }}
        >
          I’m a Sticky Pinned Section ✨
        </h1>
      </section>

      {/* Spacer after pinned section */}
      <div style={{ height: '150vh', backgroundColor: '#ddd' }}></div>
    </div>
  );
}

export default App;
