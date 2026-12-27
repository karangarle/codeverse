import { createContext, useContext } from "react";

export interface DashboardSearchTarget {
  id: string;
  title: string;
  kind: string;
}

export interface DashboardOutletContext {
  searchTarget: DashboardSearchTarget | null;
  clearSearchTarget: () => void;
  openCommandPalette: () => void;
}

export const DashboardContext = createContext<DashboardOutletContext>({
  searchTarget: null,
  clearSearchTarget: () => {},
  openCommandPalette: () => {},
});

export const useDashboardContext = () => useContext(DashboardContext);
