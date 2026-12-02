import { CATEGORIES } from '@/lib/site';

/** Categories ki badi chalti patti. Sirf sajawat hai; poori list About section mein padhi ja sakti hai. */
export default function Marquee() {
  const half = Math.ceil(CATEGORIES.length / 2);
  const rows = [CATEGORIES.slice(0, half), CATEGORIES.slice(half)];

  return (
    <div className="marquee" aria-hidden="true">
      {rows.map((row, r) => (
        <div className={`marquee-row ${r ? 'is-reverse' : ''}`} key={r}>
          {/* Do ek jaisi copy, taaki patti bina ruke ghoomti rahe */}
          {[0, 1].map((copy) => (
            <ul key={copy}>
              {row.map((name, i) => <li key={name} className={(i + r) % 2 ? 'is-line' : ''}>{name}</li>)}
            </ul>
          ))}
        </div>
      ))}
    </div>
  );
}
