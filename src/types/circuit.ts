export type GateType = 'AND' | 'OR' | 'XOR' | 'XNOR' | 'NAND' | 'NOR' | 'NOT';
export type VoltageSourceType = 'VCC' | 'GND';
export type ComponentType = GateType | 'BULB' | VoltageSourceType;

export interface Node {
  elementId: string;
  nodeIndex: number;
  type: 'input' | 'output';
}

export interface Gate {
  id: string;
  type: GateType;
  x: number;
  y: number;
  inputCount: number;
  outputValue: boolean;
}

export interface Wire {
  id: string;
  from: Node;
  to: Node;
}

export interface Bulb {
  id: string;
  x: number;
  y: number;
  pin1: Node | null;
  pin2: Node | null;
  state: boolean;
}

export interface VoltageSource {
  id: string;
  type: VoltageSourceType;
  x: number;
  y: number;
}

export interface CircuitState {
  gates: Gate[];
  wires: Wire[];
  bulbs: Bulb[];
  voltageSources: VoltageSource[];
  selectedElementId: string | null;
  selectedNodeForWire: Node | null;
  isPlaying: boolean;
}

export type CircuitAction =
  | { type: 'ADD_GATE'; payload: Gate }
  | { type: 'REMOVE_GATE'; payload: string }
  | { type: 'UPDATE_GATE'; payload: Gate }
  | { type: 'ADD_WIRE'; payload: Wire }
  | { type: 'REMOVE_WIRE'; payload: string }
  | { type: 'ADD_BULB'; payload: Bulb }
  | { type: 'REMOVE_BULB'; payload: string }
  | { type: 'UPDATE_BULB'; payload: Bulb }
  | { type: 'ADD_VOLTAGE_SOURCE'; payload: VoltageSource }
  | { type: 'REMOVE_VOLTAGE_SOURCE'; payload: string }
  | { type: 'SELECT_ELEMENT'; payload: string | null }
  | { type: 'SELECT_NODE_FOR_WIRE'; payload: Node | null }
  | { type: 'SET_PLAYING'; payload: boolean }
  | { type: 'UPDATE_GATE_OUTPUT'; payload: { gateId: string; value: boolean } }
  | { type: 'LOAD_CIRCUIT'; payload: CircuitState };
