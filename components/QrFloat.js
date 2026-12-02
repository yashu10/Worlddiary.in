'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SITE } from '@/lib/site';

const KEY = 'wd-qr-hidden';

/** Desktop par kone mein "scan karke app download karein" card. Band karne par us visit mein wapas nahi aata. */
export default function QrFloat() {
  const [past, setPast] = useState(false);
  const [covered, setCovered] = useState(false);
  const [closed, setClosed] = useState(true);

  useEffect(() => {
    try { setClosed(sessionStorage.getItem(KEY) === '1'); } catch { setClosed(false); }

    // Hero ke baad dikhao; download section, brochures aur footer ke paas chhupa do
    const check = () => {
      setPast(window.scrollY > 700);
      const h = window.innerHeight;
      const download = document.getElementById('download');
      const story = document.getElementById('how')?.getBoundingClientRect();
      setCovered(
        (Boolean(download) && download.getBoundingClientRect().top < h * 0.85) ||
        (Boolean(story) && story.top < h * 0.6 && story.bottom > h * 0.4), // kahani ke dashboard ko na dhake
      );
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  const close = () => {
    setClosed(true);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* private window mein theek hai */ }
  };

  return (
    <AnimatePresence>
      {!closed && past && !covered && (
        <motion.aside className="qr-float" aria-label="Download the app"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}>
          <button type="button" onClick={close} aria-label="Hide this QR code">×</button>
          <a href={SITE.links.googlePlay} target="_blank" rel="noopener">
            <img src="/qr-play.svg" alt="QR code for the World Diary app on Google Play" width="104" height="104" />
            <b>Scan to get the app</b>
            <small>Google Play (Android)</small>
          </a>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
