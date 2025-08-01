// Import React Hooks
import { useEffect, useRef } from 'react';

// Import GSAP core library
import gsap from 'gsap';

// Import the ScrollTrigger plugin from GSAP
import { ScrollTrigger } from 'gsap/ScrollTrigger';

function App() {
  // Create a reference to the box element so we can animate it
  const boxRef = useRef(null);

  useEffect(() => {
    // Register the ScrollTrigger plugin with GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Animate the box using GSAP
    gsap.to(boxRef.current, {
      // Move the box 300px to the right on X-axis
      x: 300,

      // Animation duration: 2 seconds (only applies if scrub is false)
      duration: 8,

      // ScrollTrigger configuration object
      scrollTrigger: {
        // Element that triggers the animation when it comes into viewport
        trigger: boxRef.current,

        // Start animation when the top of box reaches 80% of the viewport height
        start: 'top 80%',

        // End animation when top of box reaches 30% of viewport height
        end: 'top 30%',

        // Synchronizes the animation progress with the scrollbar (scrub effect)
        scrub: 1, // Can also be scrub: 1 for delay smoothing

        // Displays debug markers on screen to visualize start & end points
        markers: true,
      },
    });
  }, []); // Empty dependency array -> runs only once after component mounts

  return (
    <div>
      {/* A tall section to allow scrolling down */}
      <div style={{ height: '150vh', backgroundColor: '#eee' }}>
        <h1>Scroll down to see animation 👇</h1>
      </div>

      {/* The box that will be animated */}
      <div
        ref={boxRef}
        style={{
          width: '100px',
          height: '100px',
          backgroundColor: 'green',
          margin: '0 auto', // Center horizontally
        }}
      ></div>

      {/* Another tall section to allow scrolling after box */}
      <div style={{ height: '150vh' }}></div>
    </div>
  );
}

export default App;
