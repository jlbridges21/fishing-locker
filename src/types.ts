export type GearCategory = "Rod" | "Reel" | "Line" | "Lure" | "Accessory" | "Wishlist Item";
export type Priority = "High" | "Medium" | "Low";
export type Condition = "New" | "Excellent" | "Good" | "Fair" | "Needs Repair" | "Wishlist";
export type ComboStatus = "Active" | "Missing Rod" | "Missing Reel" | "Needs Upgrade" | "Wishlist";
export type Environment = "Bay" | "Beach" | "Kayak" | "Surf";

export interface GearItem {
  id: string;
  name: string;
  category: GearCategory;
  type: string;
  size?: string;
  length?: string;
  power?: string;
  action?: string;
  bestFor: string;
  notes?: string;
  owned: boolean;
  priority?: Priority;
  condition?: Condition;
}

export interface Combo {
  id: string;
  name: string;
  rodId?: string;
  rodName: string;
  reelId?: string;
  reelName: string;
  line: string;
  leader: string;
  useCase: string;
  environment: Environment;
  technique: string;
  status: ComboStatus;
  notes?: string;
}

export interface WishlistItem {
  id: string;
  name: string;
  category: GearCategory;
  type?: string;
  priority: Priority;
  bestFor: string;
  reason: string;
  improvesSetups: string[];
}

export interface PurchaseRecommendation {
  id: string;
  name: string;
  priority: Priority;
  why: string;
  improvesSetups: string[];
  role: string;
}

export interface LockerData {
  gear: GearItem[];
  combos: Combo[];
  wishlist: WishlistItem[];
  purchaseOrder: PurchaseRecommendation[];
}

export type ViewKey = "dashboard" | "locker" | "combos" | "gaps" | "wishlist" | "settings";
