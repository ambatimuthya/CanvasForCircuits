import { useEffect } from 'react';
import { CircuitState } from '../types/circuit';
import { evaluateCircuit, getNodeValue } from '../utils/connectionParser';

interface SimulationCallbacks {
  onGateOutputUpdate: (gateId: string, value: boolean) => void;
  onBulbStateUpdate: (bulbId: string, state: boolean) => void;
}

export const useSimulation = (
  circuitState: CircuitState,
  isPlaying: boolean,
  callbacks: SimulationCallbacks
) => {
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      const nodeValues = evaluateCircuit(circuitState);

      circuitState.gates.forEach((gate) => {
        const outputKey = `${gate.id}-output`;
        const newValue = nodeValues.get(outputKey) || false;
        if (newValue !== gate.outputValue) {
          callbacks.onGateOutputUpdate(gate.id, newValue);
        }
      });

      circuitState.bulbs.forEach((bulb) => {
        let pin1Value = false;
        let pin2Value = false;

        if (bulb.pin1) {
          pin1Value = getNodeValue(bulb.pin1, circuitState, nodeValues);
        }
        if (bulb.pin2) {
          pin2Value = getNodeValue(bulb.pin2, circuitState, nodeValues);
        }

        const newState = pin1Value !== pin2Value;
        if (newState !== bulb.state) {
          callbacks.onBulbStateUpdate(bulb.id, newState);
        }
      });
    }, 100);

    return () => clearInterval(interval);
  }, [circuitState, isPlaying, callbacks]);
};
