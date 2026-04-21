import { Bulb, Node } from '../../types/circuit';
import { NodePoint } from './NodePoint';

interface BulbElementProps {
  bulb: Bulb;
  isSelected: boolean;
  selectedNodeForWire: Node | null;
  onMouseDown: (e: React.MouseEvent, bulbId: string) => void;
  onNodeClick: (node: Node) => void;
  onClick: (bulbId: string) => void;
}

export const BulbElement = ({
  bulb,
  isSelected,
  selectedNodeForWire,
  onMouseDown,
  onNodeClick,
  onClick,
}: BulbElementProps) => {
  const bulbRadius = 20;

  return (
    <g
      onMouseDown={(e) => onMouseDown(e, bulb.id)}
      onClick={() => onClick(bulb.id)}
      cursor="move"
    >
      <circle
        cx={bulb.x}
        cy={bulb.y}
        r={bulbRadius}
        fill={bulb.state ? '#ffeb3b' : '#e9ecef'}
        stroke={isSelected ? '#4c6ef5' : '#adb5bd'}
        strokeWidth={2}
      />

      {bulb.state && (
        <>
          <circle cx={bulb.x} cy={bulb.y} r={bulbRadius - 4} fill="none" opacity={0.3} />
          <circle
            cx={bulb.x}
            cy={bulb.y}
            r={bulbRadius - 8}
            fill="none"
            stroke="#f59f00"
            strokeWidth={1}
            opacity={0.5}
          />
        </>
      )}

      <NodePoint
        node={{
          elementId: bulb.id,
          nodeIndex: 0,
          type: 'input',
        }}
        x={bulb.x - 25}
        y={bulb.y}
        isSelected={
          selectedNodeForWire?.elementId === bulb.id &&
          selectedNodeForWire?.nodeIndex === 0
        }
        onNodeClick={onNodeClick}
      />

      <NodePoint
        node={{
          elementId: bulb.id,
          nodeIndex: 1,
          type: 'input',
        }}
        x={bulb.x + 25}
        y={bulb.y}
        isSelected={
          selectedNodeForWire?.elementId === bulb.id &&
          selectedNodeForWire?.nodeIndex === 1
        }
        onNodeClick={onNodeClick}
      />
    </g>
  );
};
