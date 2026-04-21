interface PlayButtonProps {
  isPlaying: boolean;
  onToggle: (playing: boolean) => void;
}

export const PlayButton = ({ isPlaying, onToggle }: PlayButtonProps) => {
  return (
    <button
      onClick={() => onToggle(!isPlaying)}
      className={`px-4 py-2 rounded font-semibold text-white transition-colors ${
        isPlaying
          ? 'bg-red-500 hover:bg-red-600'
          : 'bg-green-500 hover:bg-green-600'
      }`}
    >
      {isPlaying ? '⏹️ Stop' : '▶️ Play'}
    </button>
  );
};
