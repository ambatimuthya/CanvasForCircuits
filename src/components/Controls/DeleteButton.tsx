interface DeleteButtonProps {
  isDisabled: boolean;
  onDelete: () => void;
}

export const DeleteButton = ({ isDisabled, onDelete }: DeleteButtonProps) => {
  return (
    <button
      onClick={onDelete}
      disabled={isDisabled}
      className={`px-3 py-2 rounded font-semibold transition-colors ${
        isDisabled
          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
          : 'bg-red-500 text-white hover:bg-red-600'
      }`}
    >
      🗑️ Delete
    </button>
  );
};
