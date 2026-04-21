import { Node } from '../../types/circuit';

interface NodePointProps {
  node: Node;
  x: number;
  y: number;
  isSelected: boolean;
  onNodeClick: (node: Node) => void;
}

export const NodePoint = ({
  node,
  x,
  y,
  isSelected,
  onNodeClick,
}: NodePointProps) => {
  return (
    <circle
      cx={x}
      cy={y}
      r={8}
      fill={isSelected ? '#ff6b6b' : '#4c6ef5'}
      stroke={isSelected ? '#c92a2a' : '#364fc7'}
      strokeWidth={2}
      cursor="pointer"
      opacity={0.8}
      onClick={() => onNodeClick(node)}
      style={{
        transition: 'all 0.2s',
      }}
    />
  );
};
