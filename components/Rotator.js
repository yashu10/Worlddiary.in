'use client';
import { useEffect, useState } from 'react';
import { useAllowMotion } from './Motion';

// Sirf wahi shabd jo hamari categories mein aate hain
const WORDS = ['shop', 'salon', 'pharmacy', 'restaurant', 'mechanic', 'tutor'];

/** Hero heading mein badalta shabd. */
export default function Rotator() {
  const [i, setI] = useState(0);
  const allow = useAllowMotion();

  useEffect(() => {
    if (!allow) return;
    const t = setInterval(() => { if (!document.hidden) setI((n) => (n + 1) % WORDS.length); }, 2200);
    return () => clearInterval(t);
  }, [allow]);

  return (
    <span className="rotor">
      <span key={WORDS[i]} className="word-in">{WORDS[i]}</span>
    </span>
  );
}
