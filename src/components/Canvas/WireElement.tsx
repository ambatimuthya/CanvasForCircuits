import { Wire, CircuitState } from '../../types/circuit';

interface WireElementProps {
  wire: Wire;
  state: CircuitState;
  isSelected: boolean;
  onClick: (wireId: string) => void;
}

const getElementPosition = (
  elementId: string,
  nodeIndex: number,
  state: CircuitState,
  isOutput: boolean
): [number, number] => {
  const gate = state.gates.find((g) => g.id === elementId);
  if (gate) {
    const gateWidth = 80;
    const gateHeight = 80;
    if (isOutput) {
      return [gate.x + gateWidth, gate.y + gateHeight / 2];
    } else {
      const nodeSpacing = gateHeight / (gate.inputCount + 1);
      return [gate.x, gate.y + nodeSpacing * (nodeIndex + 1)];
    }
  }

  const bulb = state.bulbs.find((b) => b.id === elementId);
  if (bulb) {
    return isOutput ? [bulb.x + 20, bulb.y] : [bulb.x - 20, bulb.y];
  }

  const voltageSource = state.voltageSources.find((v) => v.id === elementId);
  if (voltageSource) {
    return [voltageSource.x, voltageSource.y];
  }

  return [0, 0];
};

export const WireElement = ({
  wire,
  state,
  isSelected,
  onClick,
}: WireElementProps) => {
  const fromPos = getElementPosition(
    wire.from.elementId,
    wire.from.nodeIndex,
    state,
    wire.from.type === 'output'
  );
  const toPos = getElementPosition(
    wire.to.elementId,
    wire.to.nodeIndex,
    state,
    wire.to.type === 'output'
  );

  const [fromX, fromY] = fromPos;
  const [toX, toY] = toPos;

  const midX = (fromX + toX) / 2;
  const midY = (fromY + toY) / 2;

  return (
    <g onClick={() => onClick(wire.id)} cursor="pointer">
      <path
        d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
        stroke={isSelected ? '#ff6b6b' : '#495057'}
        strokeWidth={3}
        fill="none"
        strokeLinecap="round"
      />
      <path
        d={`M ${fromX} ${fromY} Q ${midX} ${midY} ${toX} ${toY}`}
        stroke="transparent"
        strokeWidth={12}
        fill="none"
        opacity={0}
      />
    </g>
  );
};
