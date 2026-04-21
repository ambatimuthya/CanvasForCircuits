import { useReducer, useCallback } from 'react';
import { CircuitState, CircuitAction, Gate, Wire, Bulb, VoltageSource } from '../types/circuit';

const initialState: CircuitState = {
  gates: [],
  wires: [],
  bulbs: [],
  voltageSources: [],
  selectedElementId: null,
  selectedNodeForWire: null,
  isPlaying: false,
};

const circuitReducer = (state: CircuitState, action: CircuitAction): CircuitState => {
  switch (action.type) {
    case 'ADD_GATE':
      return { ...state, gates: [...state.gates, action.payload] };

    case 'REMOVE_GATE': {
      const gateId = action.payload;
      return {
        ...state,
        gates: state.gates.filter((g) => g.id !== gateId),
        wires: state.wires.filter(
          (w) => w.from.elementId !== gateId && w.to.elementId !== gateId
        ),
      };
    }

    case 'UPDATE_GATE':
      return {
        ...state,
        gates: state.gates.map((g) => (g.id === action.payload.id ? action.payload : g)),
      };

    case 'ADD_WIRE':
      return { ...state, wires: [...state.wires, action.payload] };

    case 'REMOVE_WIRE':
      return { ...state, wires: state.wires.filter((w) => w.id !== action.payload) };

    case 'ADD_BULB':
      return { ...state, bulbs: [...state.bulbs, action.payload] };

    case 'REMOVE_BULB':
      return { ...state, bulbs: state.bulbs.filter((b) => b.id !== action.payload) };

    case 'UPDATE_BULB':
      return {
        ...state,
        bulbs: state.bulbs.map((b) => (b.id === action.payload.id ? action.payload : b)),
      };

    case 'ADD_VOLTAGE_SOURCE':
      return { ...state, voltageSources: [...state.voltageSources, action.payload] };

    case 'REMOVE_VOLTAGE_SOURCE':
      return {
        ...state,
        voltageSources: state.voltageSources.filter((v) => v.id !== action.payload),
        wires: state.wires.filter(
          (w) => w.from.elementId !== action.payload && w.to.elementId !== action.payload
        ),
      };

    case 'SELECT_ELEMENT':
      return { ...state, selectedElementId: action.payload };

    case 'SELECT_NODE_FOR_WIRE':
      return { ...state, selectedNodeForWire: action.payload };

    case 'SET_PLAYING':
      return { ...state, isPlaying: action.payload };

    case 'UPDATE_GATE_OUTPUT': {
      const { gateId, value } = action.payload;
      return {
        ...state,
        gates: state.gates.map((g) =>
          g.id === gateId ? { ...g, outputValue: value } : g
        ),
      };
    }

    case 'LOAD_CIRCUIT':
      return action.payload;

    default:
      return state;
  }
};

export const useCircuitState = () => {
  const [state, dispatch] = useReducer(circuitReducer, initialState);

  const addGate = useCallback((gate: Gate) => {
    dispatch({ type: 'ADD_GATE', payload: gate });
  }, []);

  const removeGate = useCallback((gateId: string) => {
    dispatch({ type: 'REMOVE_GATE', payload: gateId });
  }, []);

  const updateGate = useCallback((gate: Gate) => {
    dispatch({ type: 'UPDATE_GATE', payload: gate });
  }, []);

  const addWire = useCallback((wire: Wire) => {
    dispatch({ type: 'ADD_WIRE', payload: wire });
  }, []);

  const removeWire = useCallback((wireId: string) => {
    dispatch({ type: 'REMOVE_WIRE', payload: wireId });
  }, []);

  const addBulb = useCallback((bulb: Bulb) => {
    dispatch({ type: 'ADD_BULB', payload: bulb });
  }, []);

  const removeBulb = useCallback((bulbId: string) => {
    dispatch({ type: 'REMOVE_BULB', payload: bulbId });
  }, []);

  const updateBulb = useCallback((bulb: Bulb) => {
    dispatch({ type: 'UPDATE_BULB', payload: bulb });
  }, []);

  const addVoltageSource = useCallback((source: VoltageSource) => {
    dispatch({ type: 'ADD_VOLTAGE_SOURCE', payload: source });
  }, []);

  const removeVoltageSource = useCallback((sourceId: string) => {
    dispatch({ type: 'REMOVE_VOLTAGE_SOURCE', payload: sourceId });
  }, []);

  const selectElement = useCallback((elementId: string | null) => {
    dispatch({ type: 'SELECT_ELEMENT', payload: elementId });
  }, []);

  const selectNodeForWire = useCallback((node) => {
    dispatch({ type: 'SELECT_NODE_FOR_WIRE', payload: node });
  }, []);

  const setPlaying = useCallback((isPlaying: boolean) => {
    dispatch({ type: 'SET_PLAYING', payload: isPlaying });
  }, []);

  const updateGateOutput = useCallback((gateId: string, value: boolean) => {
    dispatch({ type: 'UPDATE_GATE_OUTPUT', payload: { gateId, value } });
  }, []);

  const loadCircuit = useCallback((circuit: CircuitState) => {
    dispatch({ type: 'LOAD_CIRCUIT', payload: circuit });
  }, []);

  return {
    state,
    addGate,
    removeGate,
    updateGate,
    addWire,
    removeWire,
    addBulb,
    removeBulb,
    updateBulb,
    addVoltageSource,
    removeVoltageSource,
    selectElement,
    selectNodeForWire,
    setPlaying,
    updateGateOutput,
    loadCircuit,
  };
};
