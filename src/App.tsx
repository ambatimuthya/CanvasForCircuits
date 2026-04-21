import { useCallback, useEffect, useState } from 'react';
import { CircuitCanvas } from './components/Canvas/CircuitCanvas';
import { ComponentLibrary } from './components/Sidebar/ComponentLibrary';
import { SaveLoadPanel } from './components/Sidebar/SaveLoadPanel';
import { PlayButton } from './components/Controls/PlayButton';
import { UndoRedoButtons } from './components/Controls/UndoRedoButtons';
import { DeleteButton } from './components/Controls/DeleteButton';
import { useCircuitState } from './hooks/useCircuitState';
import { useHistory } from './hooks/useHistory';
import { useSimulation } from './hooks/useSimulation';
import { CircuitState, Gate, Wire, Bulb, VoltageSource, GateType } from './types/circuit';
import { saveToLocalStorage, loadFromLocalStorage, importFromJSON, exportAsJSON } from './utils/fileIO';
import './App.css';

function App() {
  const circuit = useCircuitState();
  const history = useHistory(circuit.state);
  const [draggedComponent, setDraggedComponent] = useState<{
    type: string;
    data?: unknown;
  } | null>(null);

  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved) {
      circuit.loadCircuit(saved);
      history.reset(saved);
    }
  }, []);

  useEffect(() => {
    saveToLocalStorage(history.state);
  }, [history.state]);

  const handlePush = useCallback(
    (newState: CircuitState) => {
      history.push(newState);
      circuit.loadCircuit(newState);
    },
    [history, circuit]
  );

  useSimulation(history.state, history.state.isPlaying, {
    onGateOutputUpdate: (gateId, value) => {
      const gate = history.state.gates.find((g) => g.id === gateId);
      if (gate && gate.outputValue !== value) {
        const updatedGate = { ...gate, outputValue: value };
        const newState = {
          ...history.state,
          gates: history.state.gates.map((g) => (g.id === gateId ? updatedGate : g)),
        };
        handlePush(newState);
      }
    },
    onBulbStateUpdate: (bulbId, state) => {
      const bulb = history.state.bulbs.find((b) => b.id === bulbId);
      if (bulb && bulb.state !== state) {
        const updatedBulb = { ...bulb, state };
        const newState = {
          ...history.state,
          bulbs: history.state.bulbs.map((b) => (b.id === bulbId ? updatedBulb : b)),
        };
        handlePush(newState);
      }
    },
  });

  const handleDragStart = (e: React.DragEvent, component: { type: string; data?: unknown }) => {
    setDraggedComponent(component);
    e.dataTransfer.effectAllowed = 'copy';
  };

  const handleCanvasDrop = useCallback(
    (component: { type: string; data?: unknown }, x: number, y: number) => {
      const newState = { ...history.state };

      if (component.type === 'gate') {
        const gateType = (component.data as { gateType: GateType }).gateType;
        const newGate: Gate = {
          id: `gate-${Date.now()}`,
          type: gateType,
          x: x - 40,
          y: y - 40,
          inputCount: gateType === 'NOT' ? 1 : 2,
          outputValue: false,
        };
        newState.gates = [...newState.gates, newGate];
      } else if (component.type === 'bulb') {
        const newBulb: Bulb = {
          id: `bulb-${Date.now()}`,
          x: x,
          y: y,
          pin1: null,
          pin2: null,
          state: false,
        };
        newState.bulbs = [...newState.bulbs, newBulb];
      } else if (component.type === 'voltageSource') {
        const sourceLabel = document.querySelector('[draggable="true"]')?.textContent || 'VCC';
        const type = sourceLabel.includes('VCC') ? 'VCC' : 'GND';
        const newSource: VoltageSource = {
          id: `source-${Date.now()}`,
          type,
          x: x,
          y: y,
        };
        newState.voltageSources = [...newState.voltageSources, newSource];
      }

      handlePush(newState);
      setDraggedComponent(null);
    },
    [history.state, handlePush]
  );

  const handleGateMove = useCallback(
    (gateId: string, x: number, y: number) => {
      const updatedGate = history.state.gates.find((g) => g.id === gateId);
      if (!updatedGate) return;

      const newState = {
        ...history.state,
        gates: history.state.gates.map((g) =>
          g.id === gateId ? { ...g, x: Math.max(0, x), y: Math.max(0, y) } : g
        ),
      };
      circuit.loadCircuit(newState);
    },
    [history.state, circuit]
  );

  const handleBulbMove = useCallback(
    (bulbId: string, x: number, y: number) => {
      const newState = {
        ...history.state,
        bulbs: history.state.bulbs.map((b) =>
          b.id === bulbId ? { ...b, x: Math.max(0, x), y: Math.max(0, y) } : b
        ),
      };
      circuit.loadCircuit(newState);
    },
    [history.state, circuit]
  );

  const handleVoltageSourceMove = useCallback(
    (sourceId: string, x: number, y: number) => {
      const newState = {
        ...history.state,
        voltageSources: history.state.voltageSources.map((v) =>
          v.id === sourceId ? { ...v, x: Math.max(0, x), y: Math.max(0, y) } : v
        ),
      };
      circuit.loadCircuit(newState);
    },
    [history.state, circuit]
  );

  const handleDelete = useCallback(
    (type: string, id: string) => {
      const newState = { ...history.state };
      if (type === 'gate') {
        newState.gates = newState.gates.filter((g) => g.id !== id);
        newState.wires = newState.wires.filter(
          (w) => w.from.elementId !== id && w.to.elementId !== id
        );
      } else if (type === 'wire') {
        newState.wires = newState.wires.filter((w) => w.id !== id);
      } else if (type === 'bulb') {
        newState.bulbs = newState.bulbs.filter((b) => b.id !== id);
        newState.wires = newState.wires.filter(
          (w) => w.from.elementId !== id && w.to.elementId !== id
        );
      } else if (type === 'voltageSource') {
        newState.voltageSources = newState.voltageSources.filter((v) => v.id !== id);
        newState.wires = newState.wires.filter(
          (w) => w.from.elementId !== id && w.to.elementId !== id
        );
      }
      handlePush(newState);
    },
    [history.state, handlePush]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Delete') {
        if (history.state.selectedElementId) {
          handleDelete('gate', history.state.selectedElementId);
          circuit.selectElement(null);
        }
      }
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault();
        history.undo();
      }
      if (e.ctrlKey && e.key === 'y') {
        e.preventDefault();
        history.redo();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [history.state.selectedElementId, handleDelete, history, circuit]);

  const handleSave = () => {
    exportAsJSON(history.state, 'circuit.json');
  };

  const handleLoad = async (file: File) => {
    const loaded = await importFromJSON(file);
    if (loaded) {
      history.reset(loaded);
      circuit.loadCircuit(loaded);
    }
  };

  const handleClear = () => {
    const emptyState: CircuitState = {
      gates: [],
      wires: [],
      bulbs: [],
      voltageSources: [],
      selectedElementId: null,
      selectedNodeForWire: null,
      isPlaying: false,
    };
    history.reset(emptyState);
    circuit.loadCircuit(emptyState);
  };

  return (
    <div className="flex h-screen w-full bg-gray-100">
      <div className="w-64 bg-white border-r border-gray-300 p-4 overflow-y-auto flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 mb-1">ElectronicsPaint</h1>
          <p className="text-xs text-gray-500">Logic Circuit Simulator</p>
        </div>

        <div className="flex flex-col gap-2">
          <PlayButton isPlaying={history.state.isPlaying} onToggle={circuit.setPlaying} />
          <UndoRedoButtons
            canUndo={history.canUndo}
            canRedo={history.canRedo}
            onUndo={history.undo}
            onRedo={history.redo}
          />
          <DeleteButton
            isDisabled={!history.state.selectedElementId}
            onDelete={() => {
              if (history.state.selectedElementId) {
                handleDelete('gate', history.state.selectedElementId);
                circuit.selectElement(null);
              }
            }}
          />
        </div>

        <ComponentLibrary onDragStart={handleDragStart} />

        <SaveLoadPanel onSave={handleSave} onLoad={handleLoad} onClear={handleClear} />
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex-1 overflow-hidden">
          <CircuitCanvas
            state={history.state}
            onGateAdd={circuit.addGate}
            onGateMove={handleGateMove}
            onGateSelect={circuit.selectElement}
            onWireAdd={circuit.addWire}
            onWireSelect={circuit.selectElement}
            onNodeForWireSelect={circuit.selectNodeForWire}
            onBulbMove={handleBulbMove}
            onBulbSelect={circuit.selectElement}
            onVoltageSourceMove={handleVoltageSourceMove}
            onVoltageSourceSelect={circuit.selectElement}
            onDelete={handleDelete}
            draggedComponent={draggedComponent}
            onDrop={handleCanvasDrop}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
