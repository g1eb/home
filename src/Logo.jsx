// The GS monogram, redrawn from a marker sketch: a looping G whose tail
// sweeps under the S. Drawn in the current text colour. The same shapes are
// in public/favicon.svg, on the gradient tile.
export default function Logo({ title }) {
  return (
    <svg className="logo" viewBox="0 0 64 64" role="img" aria-label={title}>
      <defs>
        <linearGradient id="logo-fade" gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="59" y2="0">
          <stop offset="0.35" stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18.6 11.2C11.6 12.6 5.6 23 6.3 32.6C6.9 40.6 12.2 42.4 17.6 37.6C21.6 34 25.2 30 22.9 26.2C22.6 33 22.2 44 20 51.2C18.5 56.2 15.2 58.6 11.2 57.6C6.2 56.4 5.6 52.4 10.6 50.2" />
        <path d="M13.6 31.4L23.4 27.4" />
        <path d="M44.6 12C39.6 11.4 33.6 14 31 19.4C28.8 24 32 26.6 37.6 26.8C43.6 27 49.6 28.6 49.4 34C49.2 39.6 43.6 42.6 37.6 42.6C33.6 42.6 30.4 41.2 28.6 39.2" />
        <path d="M10.6 50.2C18 46.9 33 46.4 43.5 49.2C49.5 50.8 54.5 52.6 58.5 53.6" stroke="url(#logo-fade)" />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="2.4">
        <path d="M20.6 6.6L17.4 15" />
        <path d="M46.4 7.8L43.4 16.4" />
        <path d="M25.4 42L31.4 36.8" />
      </g>
    </svg>
  )
}
