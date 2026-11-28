interface Props {
  size?: 'sm' | 'md' | 'lg'
  showDomain?: boolean
  className?: string
}

export default function Logo({ size = 'md', showDomain = true, className = '' }: Props) {
  const dim = size === 'sm' ? 36 : size === 'lg' ? 52 : 44

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Mark: enso + M-wave + bindu */}
      <svg
        width={dim}
        height={dim}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <filter id="mk-brushwork" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.028 0.07" numOctaves="2" seed="17" />
            <feDisplacementMap in="SourceGraphic" scale="2.2" />
          </filter>
        </defs>

        {/* Enso: open brushstroke circle, opens at upper-right */}
        <path
          d="M 32 7 A 25 25 0 1 1 51 15"
          stroke="#C5973C" strokeWidth="3.8" strokeLinecap="round" fill="none"
          filter="url(#mk-brushwork)"
        />

        {/* M-wave: thin upstrokes, thick downstrokes (flat-nib calligraphy) */}
        <path d="M 12 44 C 13 44 13 27 20 27" stroke="#C5973C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M 20 27 C 25 27 26 37 32 37" stroke="#C5973C" strokeWidth="4"   strokeLinecap="round" fill="none" />
        <path d="M 32 37 C 38 37 39 27 44 27" stroke="#C5973C" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M 44 27 C 51 27 51 44 52 44" stroke="#C5973C" strokeWidth="4"   strokeLinecap="round" fill="none" />

        {/* Bindu: anusvar dot above the left peak */}
        <circle cx="20" cy="21" r="3.2" fill="#C5973C" />

        {/* Baseline */}
        <line x1="12" y1="44" x2="52" y2="44" stroke="#C5973C" strokeWidth="1" strokeLinecap="round" opacity="0.28" />
      </svg>

      {/* Wordmark: HTML text so Google Fonts renders correctly */}
      <div>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: size === 'sm' ? '1.1rem' : size === 'lg' ? '1.6rem' : '1.3rem',
            lineHeight: 1,
            letterSpacing: '0.055em',
            color: '#1A1247',
            margin: 0,
          }}
        >
          Man<em style={{ fontStyle: 'italic', fontWeight: 400 }}>Kavya</em>
        </p>
        {showDomain && (
          <p
            style={{
              fontFamily: "'Jost', system-ui, sans-serif",
              fontSize: '0.52rem',
              fontWeight: 300,
              letterSpacing: '0.3em',
              color: '#9A8D7B',
              marginTop: '0.3rem',
              margin: '0.3rem 0 0',
            }}
          >
            mankavya.com
          </p>
        )}
      </div>
    </div>
  )
}
