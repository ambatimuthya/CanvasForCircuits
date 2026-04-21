import { VoltageSource, Node } from '../../types/circuit';
import { NodePoint } from './NodePoint';

interface VoltageSourceElementProps {
  source: VoltageSource;
  isSelected: boolean;
  selectedNodeForWire: Node | null;
  onMouseDown: (e: React.MouseEvent, sourceId: string) => void;
  onNodeClick: (node: Node) => void;
  onClick: (sourceId: string) => void;
}

export const VoltageSourceElement = ({
  source,
  isSelected,
  selectedNodeForWire,
  onMouseDown,
  onNodeClick,
  onClick,
}: VoltageSourceElementProps) => {
  const width = 60;
  const height = 50;

  return (
    <g
      onMouseDown={(e) => onMouseDown(e, source.id)}
      onClick={() => onClick(source.id)}
      cursor="move"
    >
      <rect
        x={source.x - width / 2}
        y={source.y - height / 2}
        width={width}
        height={height}
        fill={isSelected ? '#fff3bf' : '#fff9c4'}
        stroke={isSelected ? '#f59f00' : '#fbc02d'}
        strokeWidth={2}
        rx={2}
      />

      <text
        x={source.x}
        y={source.y + 6}
        textAnchor="middle"
        fontSize="12"
        fontWeight="600"
        fill="#212529"
      >
        {source.type}
      </text>

      <NodePoint
        node={{
          elementId: source.id,
          nodeIndex: 0,
          type: 'output',
        }}
        x={source.x}
        y={source.y + height / 2 + 8}
        isSelected={
          selectedNodeForWire?.elementId === source.id
        }
        onNodeClick={onNodeClick}
      />
    </g>
  );
};
