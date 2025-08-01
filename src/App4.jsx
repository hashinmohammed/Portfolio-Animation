// TIMELINE

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

function App() {
  const box1Ref = useRef(null);
  const box2Ref = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { duration: 1 } });

    tl.to(box1Ref.current, { x: 200, backgroundColor: 'red' })
      .to(box2Ref.current, { x: 400, backgroundColor: 'green' }, '-=0.5') // Starts 0.5s before previous ends
       .to(box2Ref.current, { y: 400, backgroundColor: 'green' }, '+=0.5') // Starts 0.5s after previous ends
       .to(box2Ref.current, { x: 800, backgroundColor: 'green' }, '+=0.5') // Starts 0.5s after previous
      .to(box1Ref.current, { rotate: 360 })
      .to(box2Ref.current, { rotate: 360 });
  }, []);

  return (
    <div style={{ padding: '100px' }}>
      <div ref={box1Ref} style={{ width: '100px', height: '100px', background: 'blue', marginBottom: '20px' }}></div>
      <div ref={box2Ref} style={{ width: '100px', height: '100px', background: 'purple' }}></div>
    </div>
  );
}

export default App;
