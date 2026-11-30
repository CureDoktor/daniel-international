// Decorative neuron network: edges draw in, signals travel, nodes breathe.
const NODES = [
  [60, 80], [180, 40], [300, 110], [420, 60], [540, 130],
  [120, 200], [250, 230], [380, 190], [500, 250], [600, 200],
  [70, 320], [200, 340], [330, 300], [460, 350], [580, 320],
];
const EDGES = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [1, 6], [2, 6], [2, 7], [3, 7],
  [4, 9], [7, 8], [8, 9], [5, 6], [6, 7], [5, 10], [6, 11], [6, 12], [7, 12],
  [8, 13], [9, 14], [10, 11], [11, 12], [12, 13], [13, 14], [4, 8],
];
const HOT = new Set([2, 6, 12, 8]);

export default function NeuralField({ className = "" }) {
  return (
    <svg
      viewBox="0 0 660 400"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {EDGES.map(([a, b], i) => {
        const [x1, y1] = NODES[a];
        const [x2, y2] = NODES[b];
        return (
          <g key={i}>
            <line
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="rgba(14,17,36,0.16)"
              strokeWidth="1"
              className="neural-edge"
              style={{ "--d": `${i * 45}ms` }}
            />
            {i % 3 === 0 && (
              <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={i % 2 ? "#2FBF71" : "#FF6A1F"}
                strokeWidth="2"
                strokeLinecap="round"
                className="neural-pulse"
                style={{ "--d": `${1200 + i * 160}ms` }}
              />
            )}
          </g>
        );
      })}
      {NODES.map(([x, y], i) => (
        <g key={i}>
          {HOT.has(i) && (
            <circle
              cx={x} cy={y} r="9"
              fill={i % 2 ? "#2FBF71" : "#FF6A1F"}
              opacity="0.25"
              className="neural-node"
              style={{ "--d": `${i * 120}ms` }}
            />
          )}
          <circle
            cx={x} cy={y} r={HOT.has(i) ? 4.5 : 3}
            fill={HOT.has(i) ? (i % 2 ? "#2FBF71" : "#FF6A1F") : "#0E1124"}
          />
        </g>
      ))}
    </svg>
  );
}
