import { SITE } from '@/lib/site';

export default function StoreButtons() {
  return (
    <div className="stores">
      <a className="store" href={SITE.links.googlePlay}>
        <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 2.8v18.4L13.2 12z" fill="#32bbff" /><path d="M4 2.8L13.2 12l3-3z" fill="#32d676" />
          <path d="M4 21.2L13.2 12l3 3z" fill="#f55066" /><path d="M16.2 9l-3 3 3 3 4.3-2.4c.7-.4.7-.8 0-1.2z" fill="#ffc83d" />
        </svg>
        <span><small>GET IT ON</small>Google Play</span>
      </a>
      <a className="store" href={SITE.links.appStore}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.4 12.6c0-2.5 2-3.7 2.100-3.800-1.200-1.700-3-1.900-3.600-2-1.5-.2-3 .9-3.800.9s-2-.9-3.200-.9c-1.700 0-3.200 1-4 2.400-1.700 3-.4 7.400 1.2 9.800.8 1.200 1.800 2.500 3.100 2.400 1.200 0 1.700-.8 3.200-.8s1.900.8 3.200.8 2.200-1.2 3-2.400c.9-1.4 1.3-2.7 1.300-2.800-.1 0-2.500-1-2.500-3.600zM14 5.2c.7-.8 1.100-2 1-3.200-1 0-2.200.7-2.900 1.500-.6.7-1.200 1.900-1 3 1.100.1 2.200-.5 2.900-1.3z" />
        </svg>
        <span><small>Download on the</small>App Store</span>
      </a>
    </div>
  );
}
