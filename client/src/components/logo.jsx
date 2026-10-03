function Logo({ initials = "VP", size = 42 }) {
  return (
    <svg
      className="site-logo"
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${initials} logo`}
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#f9a8d4" />
        </linearGradient>
      </defs>
      <polygon
        points="50,4 93,27 93,73 50,96 7,73 7,27"
        fill="url(#logoGradient)"
      />
      <text
        x="50"
        y="62"
        textAnchor="middle"
        fontSize="38"
        fontWeight="700"
        fontFamily="Poppins, Segoe UI, sans-serif"
        fill="#ffffff"
      >
        {initials}
      </text>
    </svg>
  );
}

export default Logo;