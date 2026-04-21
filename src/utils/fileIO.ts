import { CircuitState } from '../types/circuit';

const STORAGE_KEY = 'electronicsPaint_circuit';

export const saveToLocalStorage = (state: CircuitState): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save to localStorage:', error);
  }
};

export const loadFromLocalStorage = (): CircuitState | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Failed to load from localStorage:', error);
    return null;
  }
};

export const exportAsJSON = (state: CircuitState, filename: string = 'circuit.json'): void => {
  const dataStr = JSON.stringify(state, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};

export const importFromJSON = (file: File): Promise<CircuitState | null> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as CircuitState;
        resolve(data);
      } catch (error) {
        console.error('Failed to parse JSON:', error);
        resolve(null);
      }
    };
    reader.onerror = () => {
      resolve(null);
    };
    reader.readAsText(file);
  });
};

export const clearLocalStorage = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};
