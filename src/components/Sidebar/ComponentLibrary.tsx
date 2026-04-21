import React from 'react';
import { GateType } from '../../types/circuit';
import { GateDiagram } from './GateDiagram';

interface DraggableComponentProps {
  type: 'gate' | 'bulb' | 'voltageSource';
  gateType?: GateType;
  label: string;
  onDragStart: (e: React.DragEvent, component: { type: string; data?: unknown }) => void;
}

const DraggableComponent = ({ type, gateType, label, onDragStart }: DraggableComponentProps) => {
  const handleDragStart = (e: React.DragEvent) => {
    const component = gateType ? { type, data: { gateType } } : { type };
    onDragStart(e, component);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className="p-2 mb-2 bg-white border border-gray-300 rounded cursor-move hover:bg-gray-50 hover:border-gray-400 transition-all flex items-center gap-2"
    >
      {gateType && <GateDiagram gateType={gateType} size={32} />}
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
};

interface ComponentLibraryProps {
  onDragStart: (e: React.DragEvent, component: { type: string; data?: unknown }) => void;
}

export const ComponentLibrary = ({ onDragStart }: ComponentLibraryProps) => {
  const gates: { type: GateType; label: string }[] = [
    { type: 'AND', label: 'AND Gate' },
    { type: 'OR', label: 'OR Gate' },
    { type: 'XOR', label: 'XOR Gate' },
    { type: 'XNOR', label: 'XNOR Gate' },
    { type: 'NAND', label: 'NAND Gate' },
    { type: 'NOR', label: 'NOR Gate' },
    { type: 'NOT', label: 'NOT Gate' },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="font-semibold text-sm mb-2 text-gray-700">Logic Gates</h3>
        {gates.map((gate) => (
          <DraggableComponent
            key={gate.type}
            type="gate"
            gateType={gate.type}
            label={gate.label}
            onDragStart={onDragStart}
          />
        ))}
      </div>

      <div>
        <h3 className="font-semibold text-sm mb-2 text-gray-700">Power Sources</h3>
        <div
          draggable
          onDragStart={(e: React.DragEvent) => {
            onDragStart(e, { type: 'voltageSource', data: { sourceType: 'VCC' } });
          }}
          className="p-2 mb-2 bg-white border border-gray-300 rounded cursor-move hover:bg-gray-50 hover:border-gray-400 transition-all"
        >
          <span className="text-xs font-medium">⚡ VCC (1)</span>
        </div>
        <div
          draggable
          onDragStart={(e: React.DragEvent) => {
            onDragStart(e, { type: 'voltageSource', data: { sourceType: 'GND' } });
          }}
          className="p-2 mb-2 bg-white border border-gray-300 rounded cursor-move hover:bg-gray-50 hover:border-gray-400 transition-all"
        >
          <span className="text-xs font-medium">⏚ GND (0)</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold text-sm mb-2 text-gray-700">Output</h3>
        <DraggableComponent
          type="bulb"
          label="Light Bulb"
          onDragStart={onDragStart}
        />
      </div>
    </div>
  );
};
