import { Gate, Node } from '../../types/circuit';
import { NodePoint } from './NodePoint';
import { getGateDisplayName } from '../../utils/gateLogic';

interface GateElementProps {
  gate: Gate;
  isSelected: boolean;
  isDragging: boolean;
  selectedNodeForWire: Node | null;
  onMouseDown: (e: React.MouseEvent, gateId: string) => void;
  onNodeClick: (node: Node) => void;
  onClick: (gateId: string) => void;
}

export const GateElement = ({
  gate,
  isSelected,
  isDragging,
  selectedNodeForWire,
  onMouseDown,
  onNodeClick,
  onClick,
}: GateElementProps) => {
  const gateWidth = 80;
  const gateHeight = 80;
  const nodeRadius = 8;

  return (
    <g
      onMouseDown={(e) => onMouseDown(e, gate.id)}
      onClick={() => onClick(gate.id)}
      cursor="move"
    >
      <rect
        x={gate.x}
        y={gate.y}
        width={gateWidth}
        height={gateHeight}
        fill={isSelected ? '#e7f5ff' : '#f1f3f5'}
        stroke={isSelected ? '#4c6ef5' : '#adb5bd'}
        strokeWidth={2}
        rx={4}
      />

      <text
        x={gate.x + gateWidth / 2}
        y={gate.y + gateHeight / 2 + 8}
        textAnchor="middle"
        fontSize="14"
        fontWeight="600"
        fill="#212529"
      >
        {getGateDisplayName(gate.type)}
      </text>

      {Array.from({ length: gate.inputCount }).map((_, i) => {
        const node: Node = {
          elementId: gate.id,
          nodeIndex: i,
          type: 'input',
        };
        const nodeSpacing = gateHeight / (gate.inputCount + 1);
        const nodeY = gate.y + nodeSpacing * (i + 1);

        const isNodeSelected =
          selectedNodeForWire?.elementId === gate.id &&
          selectedNodeForWire?.nodeIndex === i;

        return (
          <NodePoint
            key={`input-${i}`}
            node={node}
            x={gate.x - nodeRadius}
            y={nodeY}
            isSelected={isNodeSelected}
            onNodeClick={onNodeClick}
          />
        );
      })}

      {
        <NodePoint
          node={{
            elementId: gate.id,
            nodeIndex: 0,
            type: 'output',
          }}
          x={gate.x + gateWidth + nodeRadius}
          y={gate.y + gateHeight / 2}
          isSelected={
            selectedNodeForWire?.elementId === gate.id &&
            selectedNodeForWire?.type === 'output'
          }
          onNodeClick={onNodeClick}
        />
      }
    </g>
  );
};
