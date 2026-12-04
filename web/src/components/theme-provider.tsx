// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      storageKey="microai-theme"
    >
      {children}
    </NextThemesProvider>
  );
}
