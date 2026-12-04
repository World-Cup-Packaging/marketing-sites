// Stand-in for a production-run video: sealed cups moving along a conveyor.
export function ConveyorAnimation() {
  const xs = [10, 100, 190, 280, 370, 460];
  return (
    <svg viewBox="0 0 440 300" role="img" aria-label="Animation of sealed cups moving along a conveyor">
      <rect x="0" y="190" width="440" height="14" fill="#111c30" />
      <g className="anim-belt">
        {xs.map((x) => (
          <g key={x}>
            <path d={`M${x} 150h44l-5 40h-34z`} fill="#f2b632" stroke="#fff" strokeWidth="3" />
            <rect x={x - 4} y="144" width="52" height="7" rx="2" fill="#fff" />
          </g>
        ))}
      </g>
      <rect x="170" y="40" width="100" height="60" rx="8" fill="#e8edf4" />
      <path d="M205 100h30l-6 14h-18z" fill="#e8edf4" />
    </svg>
  );
}
