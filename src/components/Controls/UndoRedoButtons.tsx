interface UndoRedoButtonsProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
}

export const UndoRedoButtons = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
}: UndoRedoButtonsProps) => {
  return (
    <div className="flex gap-2">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className={`px-3 py-2 rounded font-semibold transition-colors ${
          canUndo
            ? 'bg-gray-400 text-white hover:bg-gray-500'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        ↶ Undo
      </button>
      <button
        onClick={onRedo}
        disabled={!canRedo}
        className={`px-3 py-2 rounded font-semibold transition-colors ${
          canRedo
            ? 'bg-gray-400 text-white hover:bg-gray-500'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed'
        }`}
      >
        ↷ Redo
      </button>
    </div>
  );
};
