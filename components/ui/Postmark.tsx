/** Circular postal-style stamp — a little piece of 1994 mail. */
export default function Postmark({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden>
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path id="postmark-circle" d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
        </defs>
        <circle cx="60" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.5 4" />
        <circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" strokeWidth="1.2" />
        {/* Rotate around the SVG viewBox center (60,60) — NOT the text bounding box.
            fill-box made the origin drift off-center, so the ring visibly wobbled/orbited. */}
        <g className="origin-center animate-spin-slow will-change-transform" style={{ transformBox: "view-box" }}>
          <text fontSize="10.5" letterSpacing="3.1" fill="currentColor" fontFamily="var(--font-sans)" fontWeight="600">
            <textPath href="#postmark-circle" startOffset="0">
              SUMMER OF &#39;94 · WRITING WITH CHERIE ·
            </textPath>
          </text>
        </g>
        {/* little sun in the middle */}
        <g stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
          <circle cx="60" cy="60" r="7" fill="none" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 60 + Math.cos(rad) * 11;
            const y1 = 60 + Math.sin(rad) * 11;
            const x2 = 60 + Math.cos(rad) * 15;
            const y2 = 60 + Math.sin(rad) * 15;
            return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} />;
          })}
        </g>
      </svg>
    </div>
  );
}
