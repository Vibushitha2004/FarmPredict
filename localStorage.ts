const STORAGE_KEY = "fertilizeiq_history";
const MAX_HISTORY = 10;

export interface HistoryEntry {
  id: string;
  timestamp: number;
  data: any;
  cropType: string;
}

export function saveToHistory(data: any): void {
  try {
    const history = getHistory();
    
    const normalizedData = {
      ...data,
      soilMoisture: Number(data.soilMoisture),
      nitrogen: Number(data.nitrogen),
      phosphorus: Number(data.phosphorus),
      potassium: Number(data.potassium),
      acreage: Number(data.acreage),
      temperature: data.temperature !== undefined ? Number(data.temperature) : undefined,
      rainfall: data.rainfall !== undefined ? Number(data.rainfall) : undefined,
    };
    
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      data: normalizedData,
      cropType: data.cropType,
    };
    
    history.unshift(entry);
    
    if (history.length > MAX_HISTORY) {
      history.splice(MAX_HISTORY);
    }
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (error) {
    console.error("Failed to save to history:", error);
  }
}

export function getHistory(): HistoryEntry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error("Failed to load history:", error);
    return [];
  }
}

export function getLastEntry(): any | null {
  const history = getHistory();
  if (history.length === 0) return null;
  
  const data = history[0].data;
  return {
    ...data,
    soilMoisture: Number(data.soilMoisture),
    nitrogen: Number(data.nitrogen),
    phosphorus: Number(data.phosphorus),
    potassium: Number(data.potassium),
    acreage: Number(data.acreage),
    temperature: data.temperature !== undefined ? Number(data.temperature) : undefined,
    rainfall: data.rainfall !== undefined ? Number(data.rainfall) : undefined,
  };
}

export function deleteHistoryEntry(id: string): void {
  try {
    const history = getHistory();
    const filtered = history.filter(entry => entry.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Failed to delete history entry:", error);
  }
}

export function clearHistory(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear history:", error);
  }
}
