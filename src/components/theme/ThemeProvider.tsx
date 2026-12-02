"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "portfolio-theme";

interface ThemeContextValue {
  theme: ThemeMode;
  setTheme: (next: ThemeMode) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeToDocument(mode: ThemeMode): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
}

function readInitialTheme(): ThemeMode {
  if (typeof document !== "undefined") {
    if (document.documentElement.classList.contains("light")) return "light";
    if (document.documentElement.classList.contains("dark")) return "dark";
  }
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch {
      // Ignore storage read errors
    }
  }
  return "dark";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("dark");
  const [wipeState, setWipeState] = useState<{
    active: boolean;
    target: ThemeMode;
  } | null>(null);

  useEffect(() => {
    const initial = readInitialTheme();
    setThemeState(initial);
    applyThemeToDocument(initial);
  }, []);

  const commitTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    applyThemeToDocument(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors
    }
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode) => {
      if (next === theme) return;

      const reducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion || typeof document === "undefined") {
        commitTheme(next);
        return;
      }

      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished: Promise<void>;
        };
      };

      if (typeof docWithTransition.startViewTransition === "function") {
        try {
          const transition = docWithTransition.startViewTransition(() => {
            flushSync(() => {
              commitTheme(next);
            });
          });

          void transition.ready
            .then(() => {
              document.documentElement.animate?.(
                {
                  clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
                },
                {
                  duration: 550,
                  easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                  pseudoElement: "::view-transition-new(root)",
                }
              );
            })
            .catch(() => {});
          return;
        } catch {
          // Fall back to curtain wipe if startViewTransition fails
        }
      }

      // Fallback left-to-right wipe transition when View Transitions API is unavailable
      setWipeState({ active: true, target: next });
      window.setTimeout(() => {
        commitTheme(next);
      }, 220);
      window.setTimeout(() => {
        setWipeState(null);
      }, 540);
    },
    [commitTheme, theme]
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
      {wipeState?.active && (
        <div
          aria-hidden="true"
          data-testid="theme-wipe-overlay"
          className="theme-ltr-wipe pointer-events-none fixed inset-0 z-[120]"
          style={{
            backgroundColor: wipeState.target === "light" ? "#f5f3ef" : "#151312",
          }}
        />
      )}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (ctx) return ctx;

  // Graceful fallback when components like FloatingNav are rendered standalone in tests
  return {
    theme: "dark",
    setTheme: (next: ThemeMode) => applyThemeToDocument(next),
    toggleTheme: () => {
      const isLight =
        typeof document !== "undefined" &&
        document.documentElement.classList.contains("light");
      applyThemeToDocument(isLight ? "dark" : "light");
    },
  };
}
