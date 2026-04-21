interface SaveLoadPanelProps {
  onSave: () => void;
  onLoad: (file: File) => Promise<void>;
  onClear: () => void;
}

export const SaveLoadPanel = ({ onSave, onLoad, onClear }: SaveLoadPanelProps) => {
  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await onLoad(file);
      e.target.value = '';
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <button
        onClick={onSave}
        className="w-full px-3 py-2 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
      >
        💾 Save Circuit
      </button>

      <label className="w-full px-3 py-2 bg-green-500 text-white text-sm rounded hover:bg-green-600 transition-colors cursor-pointer text-center">
        📂 Load Circuit
        <input
          type="file"
          accept=".json"
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      <button
        onClick={onClear}
        className="w-full px-3 py-2 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
      >
        🗑️ Clear All
      </button>
    </div>
  );
};
