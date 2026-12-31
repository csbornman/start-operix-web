"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  STORAGE_KEYS,
  type CurrencyCode,
  type ThemeMode,
} from "@/lib/site-config";

interface PreferencesContextValue {
  theme: ThemeMode;
  currency: CurrencyCode;
  mounted: boolean;
  toggleTheme: () => void;
  setTheme: (next: ThemeMode) => void;
  toggleCurrency: () => void;
  setCurrency: (next: CurrencyCode) => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [currency, setCurrencyState] = useState<CurrencyCode>("ZAR");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem(STORAGE_KEYS.theme);
      const docIsDark = document.documentElement.classList.contains("dark");
      const initialTheme: ThemeMode =
        savedTheme === "light" || savedTheme === "dark"
          ? savedTheme
          : docIsDark
            ? "dark"
            : "light";

      document.documentElement.classList.toggle("dark", initialTheme === "dark");
      document.documentElement.style.colorScheme = initialTheme;
      setThemeState(initialTheme);

      const savedCurrency = window.localStorage.getItem(STORAGE_KEYS.currency);
      if (savedCurrency === "ZAR" || savedCurrency === "USD") {
        setCurrencyState(savedCurrency);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    } finally {
      setMounted(true);
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    try {
      document.documentElement.classList.toggle("dark", next === "dark");
      document.documentElement.style.colorScheme = next;
      window.localStorage.setItem(STORAGE_KEYS.theme, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const setCurrency = useCallback((next: CurrencyCode) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem(STORAGE_KEYS.currency, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleCurrency = useCallback(() => {
    setCurrency(currency === "ZAR" ? "USD" : "ZAR");
  }, [currency, setCurrency]);

  const value = useMemo(
    () => ({
      theme,
      currency,
      mounted,
      toggleTheme,
      setTheme,
      toggleCurrency,
      setCurrency,
    }),
    [theme, currency, mounted, toggleTheme, setTheme, toggleCurrency, setCurrency]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const ctx = useContext(PreferencesContext);
  if (!ctx) {
    throw new Error("usePreferences must be used within PreferencesProvider");
  }
  return ctx;
}
