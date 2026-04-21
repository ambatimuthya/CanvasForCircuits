import { GateType } from '../../types/circuit';

interface GateDiagramProps {
  gateType: GateType;
  size?: number;
}

export const GateDiagram = ({ gateType, size = 40 }: GateDiagramProps) => {
  const renderGate = () => {
    const w = size;
    const h = size * 0.8;

    switch (gateType) {
      case 'AND':
        return (
          <g>
            <line x1="0" y1={h * 0.2} x2={w * 0.5} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="0" y1={h * 0.8} x2={w * 0.5} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <rect x={w * 0.3} y="0" width={w * 0.4} height={h} fill="none" stroke="black" strokeWidth="1" rx="3" />
            <circle cx={w * 0.5} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.5} cy={h * 0.8} r="2" fill="black" />
            <line x1={w * 0.7} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.7} cy={h * 0.5} r="2" fill="black" />
            <text x={w * 0.5} y={h * 0.55} fontSize="8" textAnchor="middle" fontWeight="bold">
              &
            </text>
          </g>
        );
      case 'OR':
        return (
          <g>
            <line x1="2" y1={h * 0.2} x2={w * 0.4} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="2" y1={h * 0.8} x2={w * 0.4} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <path
              d={`M ${w * 0.3} 0 Q ${w * 0.5} ${h * 0.5} ${w * 0.3} ${h} L ${w * 0.6} ${h} Q ${w * 0.8} ${h * 0.5} ${w * 0.6} 0 Z`}
              fill="none"
              stroke="black"
              strokeWidth="1"
            />
            <line x1={w * 0.7} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.2} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.2} cy={h * 0.8} r="2" fill="black" />
            <circle cx={w * 0.7} cy={h * 0.5} r="2" fill="black" />
          </g>
        );
      case 'XOR':
        return (
          <g>
            <line x1="2" y1={h * 0.2} x2={w * 0.35} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="2" y1={h * 0.8} x2={w * 0.35} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <path
              d={`M ${w * 0.32} 0 Q ${w * 0.5} ${h * 0.5} ${w * 0.32} ${h} L ${w * 0.62} ${h} Q ${w * 0.8} ${h * 0.5} ${w * 0.62} 0 Z`}
              fill="none"
              stroke="black"
              strokeWidth="1"
            />
            <path
              d={`M ${w * 0.28} 0 Q ${w * 0.35} ${h * 0.5} ${w * 0.28} ${h}`}
              fill="none"
              stroke="black"
              strokeWidth="0.8"
            />
            <line x1={w * 0.7} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.15} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.15} cy={h * 0.8} r="2" fill="black" />
            <circle cx={w * 0.7} cy={h * 0.5} r="2" fill="black" />
          </g>
        );
      case 'XNOR':
        return (
          <g>
            <line x1="2" y1={h * 0.2} x2={w * 0.35} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="2" y1={h * 0.8} x2={w * 0.35} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <path
              d={`M ${w * 0.32} 0 Q ${w * 0.5} ${h * 0.5} ${w * 0.32} ${h} L ${w * 0.62} ${h} Q ${w * 0.8} ${h * 0.5} ${w * 0.62} 0 Z`}
              fill="none"
              stroke="black"
              strokeWidth="1"
            />
            <path
              d={`M ${w * 0.28} 0 Q ${w * 0.35} ${h * 0.5} ${w * 0.28} ${h}`}
              fill="none"
              stroke="black"
              strokeWidth="0.8"
            />
            <circle cx={w * 0.9} cy={h * 0.5} r="2.5" fill="none" stroke="black" strokeWidth="1" />
            <line x1={w * 0.75} y1={h * 0.5} x2={w * 0.87} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <line x1={w * 0.93} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.15} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.15} cy={h * 0.8} r="2" fill="black" />
          </g>
        );
      case 'NAND':
        return (
          <g>
            <line x1="0" y1={h * 0.2} x2={w * 0.5} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="0" y1={h * 0.8} x2={w * 0.5} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <rect x={w * 0.3} y="0" width={w * 0.4} height={h} fill="none" stroke="black" strokeWidth="1" rx="3" />
            <circle cx={w * 0.5} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.5} cy={h * 0.8} r="2" fill="black" />
            <circle cx={w * 0.9} cy={h * 0.5} r="2.5" fill="none" stroke="black" strokeWidth="1" />
            <line x1={w * 0.7} y1={h * 0.5} x2={w * 0.87} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <line x1={w * 0.93} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <text x={w * 0.5} y={h * 0.55} fontSize="8" textAnchor="middle" fontWeight="bold">
              &
            </text>
          </g>
        );
      case 'NOR':
        return (
          <g>
            <line x1="2" y1={h * 0.2} x2={w * 0.4} y2={h * 0.2} stroke="black" strokeWidth="1" />
            <line x1="2" y1={h * 0.8} x2={w * 0.4} y2={h * 0.8} stroke="black" strokeWidth="1" />
            <path
              d={`M ${w * 0.3} 0 Q ${w * 0.5} ${h * 0.5} ${w * 0.3} ${h} L ${w * 0.6} ${h} Q ${w * 0.8} ${h * 0.5} ${w * 0.6} 0 Z`}
              fill="none"
              stroke="black"
              strokeWidth="1"
            />
            <circle cx={w * 0.9} cy={h * 0.5} r="2.5" fill="none" stroke="black" strokeWidth="1" />
            <line x1={w * 0.65} y1={h * 0.5} x2={w * 0.87} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <line x1={w * 0.93} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.2} cy={h * 0.2} r="2" fill="black" />
            <circle cx={w * 0.2} cy={h * 0.8} r="2" fill="black" />
          </g>
        );
      case 'NOT':
        return (
          <g>
            <line x1="0" y1={h * 0.5} x2={w * 0.5} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <polygon
              points={`${w * 0.5},0 ${w * 0.5},${h} ${w * 0.85},${h * 0.5}`}
              fill="none"
              stroke="black"
              strokeWidth="1"
            />
            <circle cx={w * 0.9} cy={h * 0.5} r="2.5" fill="none" stroke="black" strokeWidth="1" />
            <line x1={w * 0.85} y1={h * 0.5} x2={w * 0.88} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <line x1={w * 0.92} y1={h * 0.5} x2={w} y2={h * 0.5} stroke="black" strokeWidth="1" />
            <circle cx={w * 0.2} cy={h * 0.5} r="2" fill="black" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg width={size} height={size * 0.8} viewBox={`0 0 ${size} ${size * 0.8}`} className="inline-block">
      {renderGate()}
    </svg>
  );
};
