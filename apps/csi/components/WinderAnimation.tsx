// Stand-in for the winder video: film running onto spinning rolls.
export function WinderAnimation() {
  return (
    <svg viewBox="0 0 440 320" role="img" aria-label="Animation of plastic film winding onto two rolls">
      <path d="M0 60 L170 60 L300 170" stroke="#8fd3f4" strokeWidth="6" fill="none" />
      <circle cx="110" cy="60" r="16" fill="#4d6b88" />
      <g className="anim-roll">
        <circle cx="300" cy="200" r="78" fill="#d9eef9" />
        <circle cx="300" cy="200" r="22" fill="#0e1d2b" />
        <path d="M300 122v38M300 240v38M222 200h38M340 200h38" stroke="#8fb5cc" strokeWidth="3" />
      </g>
      <g className="anim-roll">
        <circle cx="110" cy="240" r="44" fill="#d9eef9" />
        <circle cx="110" cy="240" r="16" fill="#0e1d2b" />
        <path d="M110 196v22M110 262v22" stroke="#8fb5cc" strokeWidth="3" />
      </g>
    </svg>
  );
}
