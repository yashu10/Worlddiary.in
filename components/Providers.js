'use client';
import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import CopyGuard from './CopyGuard';

/**
 * Jinke phone/computer mein "reduce motion" on hai, unke liye animations halke ho jaate hain.
 * Demo ke liye: URL ke aage ?motion=full lagao to saare animations chalte hain.
 */
export default function Providers({ children }) {
  const [full, setFull] = useState(false);

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('motion') !== 'full') return;
    document.documentElement.dataset.motion = 'full';
    setFull(true);
  }, []);

  return (
    <MotionConfig key={full ? 'full' : 'user'} reducedMotion={full ? 'never' : 'user'}>
      <CopyGuard />
      {children}
    </MotionConfig>
  );
}
