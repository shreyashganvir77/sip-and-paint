"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type ReserveContextValue = {
  open: boolean;
  openReserve: () => void;
  closeReserve: () => void;
};

const ReserveContext = createContext<ReserveContextValue | null>(null);

export function ReserveProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openReserve = useCallback(() => setOpen(true), []);
  const closeReserve = useCallback(() => setOpen(false), []);
  const value = useMemo(
    () => ({ open, openReserve, closeReserve }),
    [open, openReserve, closeReserve],
  );

  return (
    <ReserveContext.Provider value={value}>{children}</ReserveContext.Provider>
  );
}

export function useReserve() {
  const ctx = useContext(ReserveContext);
  if (!ctx) {
    throw new Error("useReserve must be used within ReserveProvider");
  }
  return ctx;
}
