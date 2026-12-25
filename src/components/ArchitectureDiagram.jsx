import { useMemo, useState } from 'react';

const KIND_STYLES = {
  user: { fill: '#FFFFFF', stroke: '#FFFFFF', text: '#050505', dash: undefined },
  app: { fill: '#18181B', stroke: '#FFFFFF', text: '#FFFFFF', dash: undefined },
  module: { fill: '#0F0F12', stroke: '#A1A1AA', text: '#F4F4F5', dash: undefined },
  data: { fill: '#09090B', stroke: '#E4E4E7', text: '#E4E4E7', dash: undefined },
  draft: { fill: 'rgba(255, 255, 255, 0.04)', stroke: '#A1A1AA', text: '#D4D4D8', dash: '5 4' },
};

function buildLayout(nodes, vertical = false) {
  const byLevel = new Map();
  let maxLevel = 0;
  nodes.forEach((n) => {
    maxLevel = Math.max(maxLevel, n.level);
    if (!byLevel.has(n.level)) byLevel.set(n.level, []);
    byLevel.get(n.level).push(n);
  });

  const pos = {};
  if (!vertical) {
    const width = 760;
    const maxRows = Math.max(...Array.from(byLevel.values()).map((arr) => arr.length));
    const height = Math.max(150, maxRows * 68 + 28);
    const padX = 76;
    const usableW = width - padX * 2;

    byLevel.forEach((group, lvl) => {
      const x = maxLevel === 0 ? width / 2 : padX + (lvl / maxLevel) * usableW;
      group.forEach((n, idx) => {
        const y = ((idx + 1) / (group.length + 1)) * height;
        pos[n.id] = { x, y, node: n };
      });
    });
    return { width, height, pos, nodeW: 116, nodeH: 42 };
  }

  const width = 340;
  const rowGap = 66;
  const height = (maxLevel + 1) * rowGap + 24;
  byLevel.forEach((group, lvl) => {
    const y = 36 + lvl * rowGap;
    group.forEach((n, idx) => {
      const x =
        group.length === 1
          ? width / 2
          : 54 + (idx / (group.length - 1)) * (width - 108);
      pos[n.id] = { x, y, node: n };
    });
  });
  return { width, height, pos, nodeW: 96, nodeH: 40 };
}

function DiagramCanvas({ diagram, vertical = false, replayKey = 0 }) {
  const { width, height, pos, nodeW, nodeH } = useMemo(
    () => buildLayout(diagram.nodes, vertical),
    [diagram.nodes, vertical]
  );

  return (
    <svg
      key={`${vertical ? 'v' : 'h'}-${replayKey}`}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto overflow-visible"
      role="img"
      aria-label="System architecture diagram"
    >
      {diagram.edges.map(([fromId, toId], idx) => {
        const a = pos[fromId];
        const b = pos[toId];
        if (!a || !b) return null;

        let d = '';
        if (!vertical) {
          const sx = a.x + nodeW / 2 - 3;
          const sy = a.y;
          const tx = b.x - nodeW / 2 + 3;
          const ty = b.y;
          const midX = (sx + tx) / 2;
          d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ty}, ${tx} ${ty}`;
        } else {
          const sx = a.x;
          const sy = a.y + nodeH / 2 - 2;
          const tx = b.x;
          const ty = b.y - nodeH / 2 + 2;
          const midY = (sy + ty) / 2;
          d = `M ${sx} ${sy} C ${sx} ${midY}, ${tx} ${midY}, ${tx} ${ty}`;
        }

        const isDraft = a.node.kind === 'draft' || b.node.kind === 'draft';

        return (
          <g key={`${fromId}-${toId}-${idx}`}>
            <path
              d={d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.14)"
              strokeWidth="1.8"
              strokeDasharray={isDraft ? '4 4' : undefined}
            />
            <path
              d={d}
              pathLength="1"
              fill="none"
              stroke={isDraft ? '#A1A1AA' : '#FFFFFF'}
              strokeWidth="2.2"
              strokeLinecap="round"
              style={{ '--pipe-delay': `${80 + idx * 90}ms` }}
              className="diagram-pipe"
            />
          </g>
        );
      })}

      {diagram.nodes.map((node, idx) => {
        const p = pos[node.id];
        if (!p) return null;
        const st = KIND_STYLES[node.kind] || KIND_STYLES.module;
        const lines = node.label.split('\n');

        return (
          <g
            key={node.id}
            style={{ '--node-delay': `${35 + idx * 65}ms` }}
            className="diagram-node"
          >
            <rect
              x={p.x - nodeW / 2}
              y={p.y - nodeH / 2}
              width={nodeW}
              height={nodeH}
              rx="11"
              fill={st.fill}
              stroke={st.stroke}
              strokeWidth="1.7"
              strokeDasharray={st.dash}
            />
            <text
              x={p.x}
              y={lines.length > 1 ? p.y - 3 : p.y + 4}
              textAnchor="middle"
              fill={st.text}
              fontFamily="JetBrains Mono, monospace"
              fontSize={vertical ? '10' : '11'}
              fontWeight="500"
            >
              {lines.map((ln, lIdx) => (
                <tspan key={lIdx} x={p.x} dy={lIdx === 0 ? 0 : 12}>
                  {ln}
                </tspan>
              ))}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function ArchitectureDiagram({ diagram }) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <div className="relative rounded-2xl bg-[#08080A] border border-white/12 p-4">
      <button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        className="absolute top-2.5 right-2.5 z-10 rounded-full bg-white/8 hover:bg-white/16 border border-white/18 px-2.5 py-0.5 font-mono text-[10.5px] text-zinc-200 transition-colors cursor-pointer"
        aria-label="Replay diagram animation"
      >
        ↻ Replay
      </button>

      <div className="hidden sm:block pt-2">
        <DiagramCanvas diagram={diagram} vertical={false} replayKey={replayKey} />
      </div>
      <div className="block sm:hidden pt-4">
        <DiagramCanvas diagram={diagram} vertical={true} replayKey={replayKey} />
      </div>
    </div>
  );
}
