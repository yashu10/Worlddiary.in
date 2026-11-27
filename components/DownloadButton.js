'use client';

const ARROW = (
  <svg className="dl-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path className="dl-arrow" d="M12 4v11M7 10l5 5 5-5" />
    <path d="M5 20h14" />
  </svg>
);

/** Ek click mein do kaam: PDF download hoti hai (link se) aur naye tab mein preview khulta hai. */
export default function DownloadButton({ file, label, children, className = '' }) {
  const preview = () => window.open(file, '_blank', 'noopener');

  return (
    <a className={`btn btn-gold btn-download ${className}`} href={file} download onClick={preview}
      aria-label={`${label} (downloads the PDF and opens a preview in a new tab)`}>
      {ARROW}<span>{children}</span>
    </a>
  );
}
