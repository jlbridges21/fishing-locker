import { starterData } from "../data/starterData";
import { LockerData } from "../types";

const STORAGE_KEY = "fishing-locker:data:v1";

export function loadLockerData(): LockerData {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return starterData;

  try {
    const parsed = JSON.parse(stored) as LockerData;
    if (!Array.isArray(parsed.gear) || !Array.isArray(parsed.combos) || !Array.isArray(parsed.wishlist)) {
      return starterData;
    }
    return {
      ...starterData,
      ...parsed,
      purchaseOrder: parsed.purchaseOrder?.length ? parsed.purchaseOrder : starterData.purchaseOrder,
    };
  } catch {
    return starterData;
  }
}

export function saveLockerData(data: LockerData) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetLockerData(): LockerData {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(starterData));
  return starterData;
}
