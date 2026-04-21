import { useRef, useState } from 'react';
import { CircuitState, Gate, Node, Wire, Bulb, VoltageSource } from '../../types/circuit';
import { GateElement } from './GateElement';
import { WireElement } from './WireElement';
import { BulbElement } from './BulbElement';
import { VoltageSourceElement } from './VoltageSourceElement';

interface CircuitCanvasProps {
  state: CircuitState;
  onGateAdd: (gate: Gate) => void;
  onGateMove: (gateId: string, x: number, y: number) => void;
  onGateSelect: (gateId: string | null) => void;
  onWireAdd: (wire: Wire) => void;
  onWireSelect: (wireId: string | null) => void;
  onNodeForWireSelect: (node: Node | null) => void;
  onBulbMove: (bulbId: string, x: number, y: number) => void;
  onBulbSelect: (bulbId: string | null) => void;
  onVoltageSourceMove: (sourceId: string, x: number, y: number) => void;
  onVoltageSourceSelect: (sourceId: string | null) => void;
  onDelete: (type: string, id: string) => void;
  draggedComponent?: { type: string; id: string; data?: unknown } | null;
  onDrop?: (component: { type: string; id: string; data?: unknown }, x: number, y: number) => void;
}

export const CircuitCanvas = ({
  state,
  onGateAdd,
  onGateMove,
  onGateSelect,
  onWireAdd,
  onWireSelect,
  onNodeForWireSelect,
  onBulbMove,
  onBulbSelect,
  onVoltageSourceMove,
  onVoltageSourceSelect,
  onDelete,
  draggedComponent,
  onDrop,
}: CircuitCanvasProps) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [dragging, setDragging] = useState<{ type: string; id: string; offsetX: number; offsetY: number } | null>(
    null
  );
  const [selectedWireId, setSelectedWireId] = useState<string | null>(null);
  const [selectRect, setSelectRect] = useState<{ x: number; y: number; width: number; height: number } | null>(null);
  const [selectStart, setSelectStart] = useState<{ x: number; y: number } | null>(null);

  const handleCanvasMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    if ((e.target as SVGElement).tagName !== 'svg') return;
    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    setSelectStart({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleGateMouseDown = (e: React.MouseEvent, gateId: string) => {
    e.stopPropagation();
    const gate = state.gates.find((g) => g.id === gateId);
    if (!gate) return;

    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - rect.left - gate.x;
    const offsetY = e.clientY - rect.top - gate.y;

    setDragging({ type: 'gate', id: gateId, offsetX, offsetY });
    onGateSelect(gateId);
  };

  const handleBulbMouseDown = (e: React.MouseEvent, bulbId: string) => {
    e.stopPropagation();
    const bulb = state.bulbs.find((b) => b.id === bulbId);
    if (!bulb) return;

    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - rect.left - bulb.x;
    const offsetY = e.clientY - rect.top - bulb.y;

    setDragging({ type: 'bulb', id: bulbId, offsetX, offsetY });
    onBulbSelect(bulbId);
  };

  const handleVoltageSourceMouseDown = (e: React.MouseEvent, sourceId: string) => {
    e.stopPropagation();
    const source = state.voltageSources.find((v) => v.id === sourceId);
    if (!source) return;

    const rect = svgRef.current?.getBoundingClientRect();
    if (!rect) return;

    const offsetX = e.clientX - rect.left - source.x;
    const offsetY = e.clientY - rect.top - source.y;

    setDragging({ type: 'voltageSource', id: sourceId, offsetX, offsetY });
    onVoltageSourceSelect(sourceId);
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;

    if (dragging) {
      const x = currentX - dragging.offsetX;
      const y = currentY - dragging.offsetY;

      if (dragging.type === 'gate') {
        onGateMove(dragging.id, x, y);
      } else if (dragging.type === 'bulb') {
        onBulbMove(dragging.id, x, y);
      } else if (dragging.type === 'voltageSource') {
        onVoltageSourceMove(dragging.id, x, y);
      }
    } else if (selectStart) {
      const width = currentX - selectStart.x;
      const height = currentY - selectStart.y;
      setSelectRect({
        x: Math.min(selectStart.x, currentX),
        y: Math.min(selectStart.y, currentY),
        width: Math.abs(width),
        height: Math.abs(height),
      });
    }
  };

  const handleMouseUp = () => {
    setDragging(null);
    if (selectStart && selectRect) {
      onGateSelect(null);
      onBulbSelect(null);
      onVoltageSourceSelect(null);
    }
    setSelectStart(null);
    setSelectRect(null);
  };

  const handleWireClick = (wireId: string) => {
    setSelectedWireId(wireId);
    onWireSelect(wireId);
  };

  const handleNodeClick = (node: Node) => {
    if (state.selectedNodeForWire === null) {
      onNodeForWireSelect(node);
    } else if (
      state.selectedNodeForWire.elementId === node.elementId &&
      state.selectedNodeForWire.nodeIndex === node.nodeIndex &&
      state.selectedNodeForWire.type === node.type
    ) {
      onNodeForWireSelect(null);
    } else {
      const fromNode = state.selectedNodeForWire;
      const toNode = node;

      if (fromNode.type === 'input' && toNode.type === 'output') {
        const wire: Wire = {
          id: `wire-${Date.now()}`,
          from: toNode,
          to: fromNode,
        };
        onWireAdd(wire);
      } else if (fromNode.type === 'output' && toNode.type === 'input') {
        const wire: Wire = {
          id: `wire-${Date.now()}`,
          from: fromNode,
          to: toNode,
        };
        onWireAdd(wire);
      }

      onNodeForWireSelect(null);
    }
  };

  const handleCanvasDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleCanvasDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedComponent || !svgRef.current || !onDrop) return;

    const rect = svgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    onDrop(draggedComponent, x, y);
  };

  return (
    <svg
      ref={svgRef}
      className="w-full h-full bg-gray-50 border border-gray-300"
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onDragOver={handleCanvasDragOver}
      onDrop={handleCanvasDrop}
    >
      {selectRect && (
        <rect
          x={selectRect.x}
          y={selectRect.y}
          width={selectRect.width}
          height={selectRect.height}
          fill="rgba(76, 110, 245, 0.1)"
          stroke="#4c6ef5"
          strokeWidth={1}
          strokeDasharray="4"
          pointerEvents="none"
        />
      )}

      {state.wires.map((wire) => (
        <WireElement
          key={wire.id}
          wire={wire}
          state={state}
          isSelected={selectedWireId === wire.id}
          onClick={handleWireClick}
        />
      ))}

      {state.gates.map((gate) => (
        <GateElement
          key={gate.id}
          gate={gate}
          isSelected={state.selectedElementId === gate.id}
          isDragging={dragging?.id === gate.id}
          selectedNodeForWire={state.selectedNodeForWire}
          onMouseDown={handleGateMouseDown}
          onNodeClick={handleNodeClick}
          onClick={onGateSelect}
        />
      ))}

      {state.bulbs.map((bulb) => (
        <BulbElement
          key={bulb.id}
          bulb={bulb}
          isSelected={state.selectedElementId === bulb.id}
          selectedNodeForWire={state.selectedNodeForWire}
          onMouseDown={handleBulbMouseDown}
          onNodeClick={handleNodeClick}
          onClick={onBulbSelect}
        />
      ))}

      {state.voltageSources.map((source) => (
        <VoltageSourceElement
          key={source.id}
          source={source}
          isSelected={state.selectedElementId === source.id}
          selectedNodeForWire={state.selectedNodeForWire}
          onMouseDown={handleVoltageSourceMouseDown}
          onNodeClick={handleNodeClick}
          onClick={onVoltageSourceSelect}
        />
      ))}
    </svg>
  );
};
