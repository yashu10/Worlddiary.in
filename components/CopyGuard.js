'use client';
import { useEffect } from 'react';

/**
 * Aam visitor ke liye copy band karta hai: select, copy, cut, right-click aur image drag.
 * Ye poori suraksha nahi hai: page source, developer tools aur screenshot se content phir bhi liya ja sakta hai.
 * Search engines par iska asar nahi padta.
 */
const BLOCKED = ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'];

export default function CopyGuard() {
  useEffect(() => {
    const block = (e) => e.preventDefault();
    BLOCKED.forEach((type) => document.addEventListener(type, block));
    return () => BLOCKED.forEach((type) => document.removeEventListener(type, block));
  }, []);

  return null;
}
