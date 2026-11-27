const SIZE = { 'dashboard': [804, 2308], 'home': [804, 3648], 'nav-home': [804, 164], 'nav-offers': [804, 164], 'nav-saved': [804, 164], 'offers': [804, 1914], 'saved': [804, 2004] };

/** Mobile mockup. `nav` do to neeche app ka menu dikhta hai; `autoScroll` se screen khud scroll hoti hai. */
export default function Phone({ screen, nav, alt, autoScroll = false, priority = false, className = '' }) {
  const load = priority ? { fetchPriority: 'high' } : { loading: 'lazy', decoding: 'async' };
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`phone-content ${autoScroll ? 'auto-scroll' : ''}`} src={`/screens/${screen}.webp`} alt={alt}
          width={SIZE[screen][0]} height={SIZE[screen][1]} {...load} />
        {nav && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="phone-nav" src={`/screens/${nav}.webp`} alt="" width={SIZE[nav][0]} height={SIZE[nav][1]} loading="lazy" />
            <span className="phone-home" />
          </>
        )}
        <span className="phone-island" />
      </div>
    </div>
  );
}
