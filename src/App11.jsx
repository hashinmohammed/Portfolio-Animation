import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function CanvasScrollAnimation() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const frameCount = 30; // Reduced for testing
  const images = useRef([]);
  const imageSeq = useRef({ frame: 0 });

  // Create placeholder images instead of loading external ones
  useEffect(() => {
    const loadedImages = [];
    
    // Create canvas-based placeholder images
    for (let i = 0; i < frameCount; i++) {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');
      
      // Create a gradient background that changes per frame
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      const hue = (i / frameCount) * 360;
      gradient.addColorStop(0, `hsl(${hue}, 70%, 60%)`);
      gradient.addColorStop(1, `hsl(${hue + 60}, 70%, 40%)`);
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add frame number
      ctx.fillStyle = 'white';
      ctx.font = 'bold 48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(`Frame ${i + 1}`, canvas.width / 2, canvas.height / 2);
      
      // Convert canvas to image
      const img = new Image();
      img.src = canvas.toDataURL();
      loadedImages.push(img);
    }
    
    images.current = loadedImages;
    setImagesLoaded(true);
  }, [frameCount]);

  // Draw frame on canvas
  useEffect(() => {
    if (!imagesLoaded) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    const render = () => {
      const currentFrame = Math.floor(imageSeq.current.frame);
      context.clearRect(0, 0, canvas.width, canvas.height);
      
      if (images.current[currentFrame]) {
        context.drawImage(images.current[currentFrame], 0, 0, canvas.width, canvas.height);
      }
    };

    // ScrollTrigger to control frames
    gsap.to(imageSeq.current, {
      frame: frameCount - 1,
      snap: 'frame',
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '+=2000', // Reduced scroll length
        scrub: 1,
        pin: true,
        markers: true,
        onUpdate: (self) => {
          console.log('Progress:', self.progress, 'Frame:', Math.floor(imageSeq.current.frame));
        }
      },
      onUpdate: render,
    });

    render(); // Initial render

    return () => {
      ScrollTrigger.killAll();
    };
  }, [imagesLoaded, frameCount]);

  return (
    <div>
      {/* Spacer content */}
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#f0f0f0',
        fontSize: '2rem',
        fontWeight: 'bold'
      }}>
        Scroll down for canvas animation ⬇️
      </div>

      {/* Canvas container */}
      <div ref={containerRef}>
        {!imagesLoaded ? (
          <div style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#333',
            color: 'white',
            fontSize: '1.5rem'
          }}>
            Loading frames...
          </div>
        ) : (
          <canvas 
            ref={canvasRef} 
            style={{ 
              width: '100%', 
              height: '100vh', 
              display: 'block',
              backgroundColor: '#000'
            }} 
          />
        )}
      </div>

      {/* Spacer after */}
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        backgroundColor: '#ddd',
        fontSize: '1.5rem'
      }}>
        Animation complete! 🎉
      </div>
    </div>
  );
}
