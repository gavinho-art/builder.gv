export default function EcosystemIllustration() {
  return (
    <div className="relative w-full max-w-xl mx-auto aspect-[4/3]">
      <svg viewBox="0 0 600 450" className="w-full h-full">
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              stopColor="hsl(var(--brand))"
              stopOpacity="0.25"
            />
            <stop
              offset="100%"
              stopColor="hsl(var(--brand))"
              stopOpacity="0.05"
            />
          </linearGradient>
        </defs>
        <circle
          cx="300"
          cy="225"
          r="85"
          fill="url(#g1)"
          stroke="hsl(var(--brand))"
          strokeWidth="2"
        />
        <text
          x="300"
          y="230"
          textAnchor="middle"
          className="fill-current"
          fill="currentColor"
          fontSize="16"
        >
          IA Core
        </text>
        <text
          x="300"
          y="252"
          textAnchor="middle"
          fill="currentColor"
          fontSize="12"
        >
          Agentes Especializados
        </text>

        {[
          { x: 300, y: 60, label: "Design", sub: "Moodboards/Renders" },
          { x: 520, y: 200, label: "Procurement", sub: "POs/Fornecedores" },
          { x: 300, y: 390, label: "Obra", sub: "Gantt/Diário/Snagging" },
          { x: 80, y: 200, label: "Cliente", sub: "Portal/VR/Concierge" },
        ].map((n, i) => (
          <g key={i}>
            <circle
              cx={n.x}
              cy={n.y}
              r="54"
              fill="white"
              stroke="hsl(var(--border))"
            />
            <text
              x={n.x}
              y={n.y - 2}
              textAnchor="middle"
              fill="currentColor"
              fontSize="13"
            >
              {n.label}
            </text>
            <text
              x={n.x}
              y={n.y + 16}
              textAnchor="middle"
              fill="currentColor"
              fontSize="10"
            >
              {n.sub}
            </text>
            <path
              d={`M300,225 L${n.x},${n.y}`}
              stroke="hsl(var(--brand))"
              strokeWidth="2"
              fill="none"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
