import { CircuitState, Node, Gate, VoltageSource } from '../types/circuit';
import { gateLogic } from './gateLogic';

export const evaluateCircuit = (state: CircuitState): Map<string, boolean> => {
  const nodeValues = new Map<string, boolean>();
  const evaluated = new Set<string>();

  const getNodeValue = (node: Node | null): boolean => {
    if (!node) return false;
    const key = `${node.elementId}-${node.nodeIndex}`;

    if (nodeValues.has(key)) {
      return nodeValues.get(key)!;
    }

    if (evaluated.has(key)) {
      return false;
    }

    evaluated.add(key);

    // Check if it's a voltage source
    const voltageSource = state.voltageSources.find((v) => v.id === node.elementId);
    if (voltageSource) {
      const value = voltageSource.type === 'VCC' ? true : false;
      nodeValues.set(key, value);
      return value;
    }

    // Check if it's a gate output
    const gate = state.gates.find((g) => g.id === node.elementId);
    if (gate && node.type === 'output') {
      const value = gate.outputValue;
      nodeValues.set(key, value);
      return value;
    }

    // If it's a gate input, trace the wire
    if (gate && node.type === 'input') {
      const wire = state.wires.find((w) => {
        const fromGate = state.gates.find((g) => g.id === w.to.elementId);
        return (
          w.to.elementId === node.elementId &&
          w.to.nodeIndex === node.nodeIndex &&
          fromGate
        );
      });

      if (wire) {
        const value = getNodeValue(wire.from);
        nodeValues.set(key, value);
        return value;
      }

      nodeValues.set(key, false);
      return false;
    }

    return false;
  };

  // Evaluate all voltage sources first
  state.voltageSources.forEach((vs) => {
    const key = `${vs.id}-0`;
    nodeValues.set(key, vs.type === 'VCC');
  });

  // Evaluate gates in topological order (simple approach: iterate until stable)
  let changed = true;
  let iterations = 0;
  const maxIterations = 100;

  while (changed && iterations < maxIterations) {
    changed = false;
    iterations++;

    state.gates.forEach((gate) => {
      const inputs: boolean[] = [];

      for (let i = 0; i < gate.inputCount; i++) {
        const inputNode: Node = {
          elementId: gate.id,
          nodeIndex: i,
          type: 'input',
        };

        const wire = state.wires.find(
          (w) =>
            w.to.elementId === gate.id && w.to.nodeIndex === i
        );

        if (wire) {
          inputs.push(getNodeValue(wire.from));
        } else {
          inputs.push(false);
        }
      }

      const newOutput = gateLogic[gate.type](inputs);
      const outputKey = `${gate.id}-output`;
      const oldOutput = nodeValues.get(outputKey);

      if (newOutput !== oldOutput) {
        changed = true;
        nodeValues.set(outputKey, newOutput);
      }
    });
  }

  return nodeValues;
};

export const getNodeValue = (
  node: Node | null,
  state: CircuitState,
  nodeValues: Map<string, boolean>
): boolean => {
  if (!node) return false;
  const key = `${node.elementId}-${node.nodeIndex}`;

  if (node.type === 'output') {
    return nodeValues.get(`${node.elementId}-output`) || false;
  }

  return nodeValues.get(key) || false;
};
