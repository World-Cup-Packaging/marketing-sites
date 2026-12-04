// Stand-in for the trade-show video: a rotary filler indexing cups under the filler head.
export function RotaryAnimation() {
  const pockets = [[210, 94], [285, 125], [316, 200], [285, 275], [210, 306], [135, 275], [104, 200], [135, 125]];
  return (
    <svg viewBox="0 0 420 400" role="img" aria-label="Animation of a rotary cup filler indexing cups under a filler head">
      <circle cx="210" cy="200" r="160" fill="#1b4377" />
      <g className="anim-index">
        <circle cx="210" cy="200" r="138" fill="#e9eef5" />
        <circle cx="210" cy="200" r="46" fill="#0b2545" />
        {pockets.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="25" fill="#fff" stroke="#0b2545" strokeWidth="3" />
            {i >= 1 && i <= 5 ? <circle cx={x} cy={y} r="18" fill="#d6203f" /> : null}
          </g>
        ))}
      </g>
      <circle cx="210" cy="200" r="14" fill="#d6203f" />
      <rect x="184" y="14" width="52" height="46" rx="6" fill="#fff" />
      <path d="M198 60h24l-6 12h-12z" fill="#fff" />
      <circle className="anim-drop" cx="210" cy="82" r="5" fill="#d6203f" />
    </svg>
  );
}
