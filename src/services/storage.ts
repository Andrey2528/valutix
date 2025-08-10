import { IConversionRecord } from "../types";

const STORAGE_KEY = "conversion_history";

export function saveHistory(history: IConversionRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
}

export function loadHistory(): IConversionRecord[] {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}
