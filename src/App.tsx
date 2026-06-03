import { useEffect, useMemo, useState } from "react";
import ComboBuilder from "./components/ComboBuilder";
import Dashboard from "./components/Dashboard";
import GearGaps from "./components/GearGaps";
import GearLocker from "./components/GearLocker";
import Layout from "./components/Layout";
import Settings from "./components/Settings";
import Wishlist from "./components/Wishlist";
import { LockerData, Combo, GearItem, ViewKey, WishlistItem } from "./types";
import { loadLockerData, resetLockerData, saveLockerData } from "./utils/storage";

function wishlistFromGear(item: GearItem): WishlistItem {
  return {
    id: `wish-${item.id}`,
    name: item.name,
    category: item.category,
    type: item.type,
    priority: item.priority ?? "Medium",
    bestFor: item.bestFor,
    reason: item.notes || item.bestFor,
    improvesSetups: [],
  };
}

export default function App() {
  const [view, setView] = useState<ViewKey>("dashboard");
  const [data, setData] = useState<LockerData>(() => loadLockerData());
  const [situation, setSituation] = useState("Manuel Bayou Bank");
  const [comboToEdit, setComboToEdit] = useState<Combo | null>(null);

  useEffect(() => {
    saveLockerData(data);
  }, [data]);

  const dashboardData = useMemo(() => data, [data]);

  const saveGear = (item: GearItem) => {
    setData((current) => {
      const exists = current.gear.some((gear) => gear.id === item.id);
      const gear = exists ? current.gear.map((gearItem) => (gearItem.id === item.id ? item : gearItem)) : [item, ...current.gear];
      const shouldAddWishlist = !item.owned || item.category === "Wishlist Item";
      const hasWishlist = current.wishlist.some((wish) => wish.name.toLowerCase() === item.name.toLowerCase());
      return {
        ...current,
        gear,
        wishlist: shouldAddWishlist && !hasWishlist ? [wishlistFromGear(item), ...current.wishlist] : current.wishlist,
      };
    });
  };

  const deleteGear = (id: string) => {
    setData((current) => ({ ...current, gear: current.gear.filter((item) => item.id !== id) }));
  };

  const saveCombo = (combo: Combo) => {
    setData((current) => {
      const exists = current.combos.some((item) => item.id === combo.id);
      return {
        ...current,
        combos: exists ? current.combos.map((item) => (item.id === combo.id ? combo : item)) : [combo, ...current.combos],
      };
    });
  };

  const deleteCombo = (id: string) => {
    setData((current) => ({ ...current, combos: current.combos.filter((item) => item.id !== id) }));
  };

  const editComboFromDashboard = (combo: Combo) => {
    setComboToEdit(combo);
    setView("combos");
  };

  return (
    <Layout view={view} setView={setView}>
      {view === "dashboard" && (
        <Dashboard
          data={dashboardData}
          situation={situation}
          setSituation={setSituation}
          onEditCombo={editComboFromDashboard}
          onDeleteCombo={deleteCombo}
        />
      )}
      {view === "locker" && <GearLocker gear={data.gear} onSave={saveGear} onDelete={deleteGear} />}
      {view === "combos" && (
        <ComboBuilder
          combos={data.combos}
          gear={data.gear}
          initialEdit={comboToEdit}
          onInitialEditHandled={() => setComboToEdit(null)}
          onSave={saveCombo}
          onDelete={deleteCombo}
        />
      )}
      {view === "gaps" && <GearGaps data={data} />}
      {view === "wishlist" && <Wishlist wishlist={data.wishlist} />}
      {view === "settings" && (
        <Settings
          data={data}
          onImport={setData}
          onReset={() => setData(resetLockerData())}
        />
      )}
    </Layout>
  );
}
