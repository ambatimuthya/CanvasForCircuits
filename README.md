# ElectronicsPaint - Logic Circuit Simulator

A web-based **interactive logic circuit simulator** built with React, TypeScript, and SVG. Design, simulate, and test digital circuits with basic logic gates in real-time.

## Features

### Core Functionality
- **7 Logic Gates**: AND, OR, XOR, XNOR, NAND, NOR, NOT
- **Configurable Inputs**: Gates support 1-4 inputs (NOT is fixed to 1)
- **Voltage Sources**: VCC (1) and GND (0) for circuit inputs
- **Output Bulb**: Visual indicator that lights up based on voltage difference between two pins
- **Real-time Simulation**: Press Play to see circuits evaluate in real-time
- **Wire Connections**: Drag and connect nodes between gates and components

### User Interface
- **Drag-and-Drop**: Drag gates, bulbs, and voltage sources from sidebar to canvas
- **Wire Drawing**: Click nodes to select them, then click another node to connect with a wire
- **Responsive Design**: Works on desktop and mobile devices
- **Dark/Light Theme**: Clean, intuitive UI with visual feedback

### Circuit Management
- **Save/Load**: Export circuits as JSON files and import them later
- **Undo/Redo**: Full history support (Ctrl+Z / Ctrl+Y)
- **Auto-Save**: Circuits are automatically saved to localStorage
- **Clear All**: Reset the canvas to start fresh

### Keyboard Shortcuts
- **Delete**: Press Delete key to remove selected components or wires
- **Ctrl+Z**: Undo last action
- **Ctrl+Y**: Redo action

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Steps

1. **Clone or download the project**
   ```bash
   cd ElectronicsPaint
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The app will open automatically at `http://localhost:5173`

4. **Build for production** (optional)
   ```bash
   npm run build
   npm run preview
   ```

## How to Use

### Creating a Circuit

1. **Add Components**:
   - Drag logic gates (AND, OR, etc.) from the left sidebar onto the canvas
   - Drag VCC and GND voltage sources for circuit inputs
   - Drag a Light Bulb for circuit output

2. **Connect with Wires**:
   - Click on a node (blue circle) on one component
   - Click on another node to create a wire connection
   - The first selected node will turn red to indicate it's selected
   - Click the same node again to deselect and start over

3. **Run Simulation**:
   - Click the **Play** button to start the simulation
   - Components will update in real-time
   - Watch the light bulb: it lights up when there's a voltage difference between its two pins
   - Click **Stop** to pause

4. **Test Circuit Logic**:
   - Wire VCC or GND to gate inputs
   - Connect gate outputs to bulb pins
   - Bulb turns ON when pin1 voltage ≠ pin2 voltage (e.g., pin1=1, pin2=0)
   - Bulb turns OFF when voltages are equal (e.g., pin1=1, pin2=1)

### Example: AND Gate Circuit

1. Drag an AND gate to canvas
2. Drag two VCC sources and one GND source
3. Connect:
   - VCC → AND input 1
   - VCC → AND input 2
   - AND output → Bulb pin 1
   - GND → Bulb pin 2
4. Click Play
5. Result: Bulb lights up (AND outputs 1, so 1 ≠ 0 = ON)

### Example: OR Gate with Mixed Inputs

1. Drag an OR gate to canvas
2. Drag one VCC and one GND
3. Connect:
   - VCC → OR input 1
   - GND → OR input 2
   - OR output → Bulb pin 1
   - GND → Bulb pin 2
4. Click Play
5. Result: Bulb lights up (OR outputs 1, so 1 ≠ 0 = ON)

## Component Reference

### Logic Gates

| Gate | Truth Table (2-input) | Symbol |
|------|---|---|
| **AND** | 1 only when all inputs = 1 | `A·B` |
| **OR** | 1 when any input = 1 | `A+B` |
| **XOR** | 1 when inputs differ | `A⊕B` |
| **XNOR** | 1 when inputs match | `¬(A⊕B)` |
| **NAND** | NOT AND (opposite of AND) | `¬(A·B)` |
| **NOR** | NOT OR (opposite of OR) | `¬(A+B)` |
| **NOT** | Inverts input (1→0, 0→1) | `¬A` |

### Voltage Sources
- **VCC**: High voltage, logic 1
- **GND**: Ground, logic 0

### Light Bulb
- **State**: ON if pin1 voltage ≠ pin2 voltage
- **Visual**: Yellow glow when ON, gray when OFF

## Architecture

### Project Structure
```
src/
├── types/
│   └── circuit.ts           # TypeScript interfaces for circuit elements
├── utils/
│   ├── gateLogic.ts         # Boolean evaluation for each gate type
│   ├── connectionParser.ts  # Circuit evaluation engine
│   └── fileIO.ts            # Save/load and localStorage utilities
├── hooks/
│   ├── useCircuitState.ts   # Circuit state management (useReducer)
│   ├── useHistory.ts        # Undo/redo management
│   └── useSimulation.ts     # Real-time circuit evaluation
├── components/
│   ├── Canvas/
│   │   ├── CircuitCanvas.tsx      # Main SVG drawing area
│   │   ├── GateElement.tsx        # Gate component
│   │   ├── WireElement.tsx        # Wire connector
│   │   ├── BulbElement.tsx        # Output bulb
│   │   ├── VoltageSourceElement.tsx
│   │   └── NodePoint.tsx          # Connection nodes
│   ├── Sidebar/
│   │   ├── ComponentLibrary.tsx   # Draggable components
│   │   └── SaveLoadPanel.tsx      # Save/load UI
│   ├── Controls/
│   │   ├── PlayButton.tsx         # Simulation toggle
│   │   └── UndoRedoButtons.tsx    # History controls
│   └── App.tsx              # Main app shell
└── App.css                  # Tailwind styles
```

### State Management

**Circuit State** (useCircuitState):
- Gates with positions and output values
- Wires connecting components
- Bulbs with connection pins
- Voltage sources (VCC/GND)
- Selected elements for UI feedback

**History Stack** (useHistory):
- Past states (for undo)
- Current state
- Future states (for redo)

**Simulation Loop** (useSimulation):
- Evaluates circuit 100ms when playing
- Updates gate output values based on inputs
- Updates bulb states based on voltage difference

### Simulation Engine

1. **Evaluation Process**:
   - Start with fixed VCC (1) and GND (0) outputs
   - For each gate: read input values from connected wires
   - Apply gate logic (AND, OR, etc.)
   - Propagate outputs through the circuit
   - Calculate bulb states based on voltage differences

2. **Convergence**:
   - Gates are evaluated iteratively until outputs stabilize
   - Handles combinatorial circuits (no feedback loops)
   - Max 100 iterations to prevent infinite loops

## Persistence

### Auto-Save
- Circuits are automatically saved to browser localStorage
- Loaded on app startup
- Key: `electronicsPaint_circuit`

### Manual Save/Load
- **Save**: Click "💾 Save Circuit" to download JSON file
- **Load**: Click "📂 Load Circuit" to upload previously saved JSON
- JSON format includes all gates, wires, bulbs, and their positions

## Mobile Support

- Responsive layout that adapts to screen size
- Touch-friendly node sizes (20px+ tap targets)
- Works on phones and tablets (tested on recent iOS and Android)
- Sidebar collapses to bottom on screens < 768px

## Technical Stack

- **Frontend Framework**: React 18.2
- **Language**: TypeScript 5.3
- **Build Tool**: Vite 5.0
- **Styling**: Tailwind CSS 3.3
- **SVG**: Native HTML5 SVG for graphics
- **Storage**: localStorage for persistence
- **State Management**: React Hooks (useReducer, useState, useCallback)

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

- Circuits must be **acyclic** (no feedback loops) - the simulator doesn't support sequential logic yet
- Maximum ~100 gates recommended for smooth performance
- SVG rendering may be slower with very complex circuits

## Future Enhancements

- [ ] Add flip-flops and latches for sequential logic
- [ ] Custom IC / subcircuit support
- [ ] Circuit optimization and analysis tools
- [ ] Truth table generation
- [ ] Timeline/waveform viewer
- [ ] Collaborative editing (WebSockets)
- [ ] Mobile app version
- [ ] Dark mode theme
- [ ] More gate types (multiplexers, adders, etc.)

## Troubleshooting

### Bulb not turning on?
- Ensure there are voltage sources connected to the circuit
- Check that wires are properly connected (click nodes to create connections)
- Make sure Play button is active (green)

### Wires disappearing?
- Deleting a component removes all connected wires automatically
- Press Ctrl+Z to undo if accidentally deleted

### Circuit not working as expected?
- Verify your logic: use truth tables to check gate outputs
- Try simpler circuits first (e.g., VCC → Bulb pin 1, GND → Bulb pin 2)
- Auto-save may not capture rapid changes; if issues occur, refresh the page

## License

MIT License - feel free to modify and use this project

## Contributing

Found a bug or have a feature request? Feel free to open an issue or submit a pull request!

## Author

Created with React, TypeScript, and a passion for digital logic! 🎨⚡
