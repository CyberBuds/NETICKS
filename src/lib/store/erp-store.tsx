"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { INITIAL_ERP_DATA } from "@/lib/mock";
import { EXTENDED_DATA, type ExtendedRow } from "@/lib/mock/extended-data";
import type { CompanyConfig, ErpDatabase, FrappeConnectionConfig } from "@/lib/types/erp";

const STORAGE_KEY = "neticks_erp_database_v4";
const EXT_STORAGE_KEY = "neticks_erp_extended_v4";

export type ArrayCollectionKey = {
  [K in keyof ErpDatabase]: ErpDatabase[K] extends Array<{ id: string }> ? K : never;
}[keyof ErpDatabase];

type ItemOf<K extends ArrayCollectionKey> = ErpDatabase[K] extends Array<infer U> ? U : never;

interface ErpContextValue {
  db: ErpDatabase;
  extended: Record<string, ExtendedRow[]>;
  hydrated: boolean;
  addRecord: <K extends ArrayCollectionKey>(key: K, record: ItemOf<K>) => void;
  updateRecord: <K extends ArrayCollectionKey>(
    key: K,
    id: string,
    patch: Partial<ItemOf<K>>
  ) => void;
  deleteRecord: <K extends ArrayCollectionKey>(key: K, id: string) => void;
  addExtended: (collection: string, record: ExtendedRow) => void;
  updateExtended: (collection: string, id: string, patch: Partial<ExtendedRow>) => void;
  deleteExtended: (collection: string, id: string) => void;
  updateCompany: (patch: Partial<CompanyConfig>) => void;
  updateFrappeConfig: (patch: Partial<FrappeConnectionConfig>) => void;
  resetDemoData: () => void;
}

const ErpContext = createContext<ErpContextValue | null>(null);

export function ErpProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<ErpDatabase>(INITIAL_ERP_DATA);
  const [extended, setExtended] = useState<Record<string, ExtendedRow[]>>(EXTENDED_DATA);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ErpDatabase>;
        setDb({ ...INITIAL_ERP_DATA, ...parsed });
      }
      const extRaw = window.localStorage.getItem(EXT_STORAGE_KEY);
      if (extRaw) {
        const parsedExt = JSON.parse(extRaw) as Record<string, ExtendedRow[]>;
        setExtended({ ...EXTENDED_DATA, ...parsedExt });
      }
    } catch {
      // Fallback to initial seed data
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistDb = useCallback((next: ErpDatabase) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistExt = useCallback((next: Record<string, ExtendedRow[]>) => {
    try {
      window.localStorage.setItem(EXT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const addRecord = useCallback(
    <K extends ArrayCollectionKey>(key: K, record: ItemOf<K>) => {
      setDb((prev) => {
        const current = prev[key] as unknown as ItemOf<K>[];
        const next = { ...prev, [key]: [record, ...current] };
        persistDb(next);
        return next;
      });
    },
    [persistDb]
  );

  const updateRecord = useCallback(
    <K extends ArrayCollectionKey>(key: K, id: string, patch: Partial<ItemOf<K>>) => {
      setDb((prev) => {
        const current = prev[key] as unknown as Array<{ id: string }>;
        const next = {
          ...prev,
          [key]: current.map((item) => (item.id === id ? { ...item, ...patch } : item)),
        };
        persistDb(next);
        return next;
      });
    },
    [persistDb]
  );

  const deleteRecord = useCallback(
    <K extends ArrayCollectionKey>(key: K, id: string) => {
      setDb((prev) => {
        const current = prev[key] as unknown as Array<{ id: string }>;
        const next = { ...prev, [key]: current.filter((item) => item.id !== id) };
        persistDb(next);
        return next;
      });
    },
    [persistDb]
  );

  const addExtended = useCallback(
    (collection: string, record: ExtendedRow) => {
      setExtended((prev) => {
        const current = prev[collection] ?? [];
        const next = { ...prev, [collection]: [record, ...current] };
        persistExt(next);
        return next;
      });
    },
    [persistExt]
  );

  const updateExtended = useCallback(
    (collection: string, id: string, patch: Partial<ExtendedRow>) => {
      setExtended((prev) => {
        const current = prev[collection] ?? [];
        const next = {
          ...prev,
          [collection]: current.map((item) =>
            item.id === id ? ({ ...item, ...patch } as ExtendedRow) : item
          ),
        };
        persistExt(next);
        return next;
      });
    },
    [persistExt]
  );

  const deleteExtended = useCallback(
    (collection: string, id: string) => {
      setExtended((prev) => {
        const current = prev[collection] ?? [];
        const next = {
          ...prev,
          [collection]: current.filter((item) => item.id !== id),
        };
        persistExt(next);
        return next;
      });
    },
    [persistExt]
  );

  const updateCompany = useCallback(
    (patch: Partial<CompanyConfig>) => {
      setDb((prev) => {
        const next = { ...prev, company: { ...prev.company, ...patch } };
        persistDb(next);
        return next;
      });
    },
    [persistDb]
  );

  const updateFrappeConfig = useCallback(
    (patch: Partial<FrappeConnectionConfig>) => {
      setDb((prev) => {
        const next = { ...prev, frappeConfig: { ...prev.frappeConfig, ...patch } };
        persistDb(next);
        return next;
      });
    },
    [persistDb]
  );

  const resetDemoData = useCallback(() => {
    setDb(INITIAL_ERP_DATA);
    setExtended(EXTENDED_DATA);
    persistDb(INITIAL_ERP_DATA);
    persistExt(EXTENDED_DATA);
  }, [persistDb, persistExt]);

  const contextValue = useMemo<ErpContextValue>(
    () => ({
      db,
      extended,
      hydrated,
      addRecord,
      updateRecord,
      deleteRecord,
      addExtended,
      updateExtended,
      deleteExtended,
      updateCompany,
      updateFrappeConfig,
      resetDemoData,
    }),
    [
      db,
      extended,
      hydrated,
      addRecord,
      updateRecord,
      deleteRecord,
      addExtended,
      updateExtended,
      deleteExtended,
      updateCompany,
      updateFrappeConfig,
      resetDemoData,
    ]
  );

  return (
    <ErpContext.Provider value={contextValue}>
      {children}
    </ErpContext.Provider>
  );
}

export function useErp() {
  const ctx = useContext(ErpContext);
  if (!ctx) throw new Error("useErp must be used within ErpProvider");
  return ctx;
}
