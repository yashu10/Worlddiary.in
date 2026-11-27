/** Mobile mockup. `nav` do to neeche app ka menu dikhta hai; `autoScroll` se screen khud scroll hoti hai. */
export default function Phone({ screen, nav, alt, autoScroll = false, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <div className="phone-screen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={`phone-content ${autoScroll ? 'auto-scroll' : ''}`} src={`/screens/${screen}.png`} alt={alt} />
        {nav && (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="phone-nav" src={`/screens/${nav}.png`} alt="" />
            <span className="phone-home" />
          </>
        )}
        <span className="phone-island" />
      </div>
    </div>
  );
}
