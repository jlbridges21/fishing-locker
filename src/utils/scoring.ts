import { Combo, GearItem, LockerData, WishlistItem } from "../types";

export function readinessScore(combo: Combo) {
  if (combo.status === "Active") return 100;
  if (combo.status === "Needs Upgrade") return 70;
  if (combo.status === "Missing Rod" || combo.status === "Missing Reel") return 50;
  return 25;
}

export function statusTone(status: string) {
  if (status === "Active") return "green";
  if (status === "Needs Upgrade") return "amber";
  if (status.includes("Missing")) return "red";
  if (status === "Wishlist") return "blue";
  return "slate";
}

export function getGearTags(item: GearItem) {
  const text = `${item.name} ${item.type} ${item.bestFor} ${item.notes ?? ""}`.toLowerCase();
  const tags: string[] = [];
  if (text.includes("kayak")) tags.push("Kayak Ready");
  if (text.includes("beach") || text.includes("surf")) tags.push("Beach Safe");
  if (text.includes("artificial") || text.includes("paddletail") || text.includes("twitch")) tags.push("Best for Artificial");
  if (text.includes("bait") || text.includes("cork")) tags.push("Bait Setup");
  if (text.includes("heavy") || text.includes("5000") || text.includes("power")) tags.push("Heavy Duty");
  if (text.includes("light inshore") || text.includes("3000")) tags.push("Light Inshore");
  return tags.slice(0, 3);
}

export function getComboTags(combo: Combo) {
  const text = `${combo.name} ${combo.technique} ${combo.useCase} ${combo.notes ?? ""}`.toLowerCase();
  const tags: string[] = [];
  if (combo.environment === "Kayak") tags.push("Kayak Ready");
  if (combo.environment === "Beach" || combo.environment === "Surf") tags.push("Beach Safe");
  if (text.includes("artificial") || text.includes("paddletail") || text.includes("twitch")) tags.push("Best for Artificial");
  if (text.includes("bait") || text.includes("cork")) tags.push("Bait Setup");
  if (combo.status === "Needs Upgrade") tags.push("Needs Upgrade");
  if (text.includes("bigger") || text.includes("heavy") || text.includes("power")) tags.push("Heavy Duty");
  return tags.slice(0, 4);
}

export function getGaps(data: LockerData) {
  return {
    missingRods: data.combos.filter((combo) => combo.status === "Missing Rod"),
    missingReels: data.combos.filter((combo) => combo.status === "Missing Reel"),
    upgrades: data.combos.filter((combo) => combo.status === "Needs Upgrade"),
    wishlist: data.wishlist,
  };
}

export function bestNextPurchase(wishlist: WishlistItem[]) {
  return (
    wishlist.find((item) => item.name === "Shimano Nasci C3000HG") ??
    wishlist.find((item) => item.priority === "High") ??
    wishlist[0]
  );
}

export function recommendCombosForSituation(situation: string, combos: Combo[]) {
  const ranked = combos
    .filter((combo) => {
      const haystack = `${combo.name} ${combo.environment} ${combo.technique} ${combo.useCase}`.toLowerCase();
      if (situation === "Manuel Bayou Bank") return haystack.includes("manuel") || combo.environment === "Bay";
      if (situation === "Manuel Bayou Kayak") return haystack.includes("kayak") || haystack.includes("manuel");
      if (situation === "Johnson's Beach Surf") return combo.environment === "Surf" || haystack.includes("surf");
      if (situation === "Johnson's Beach Casting") return haystack.includes("johnson") && haystack.includes("casting");
      return combo.environment === "Bay" || combo.environment === "Kayak";
    })
    .sort((a, b) => readinessScore(b) - readinessScore(a));

  return ranked.slice(0, 3);
}

export function uid(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
