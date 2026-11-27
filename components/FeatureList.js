'use client';
import { motion } from 'motion/react';
import { SHOP_FEATURES } from '@/lib/site';
import { EASE } from './Motion';

export default function FeatureList() {
  return (
    <ul className="checks">
      {SHOP_FEATURES.map((f, i) => (
        <motion.li key={f} className="reveal" initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ delay: i * 0.09, duration: 0.5, ease: EASE }}>
          <span>✓</span>{f}
        </motion.li>
      ))}
    </ul>
  );
}
