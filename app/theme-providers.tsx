'use client'

import { ThemeProvider } from 'next-themes'

// The site is light only (brief, Nov 2026). The provider stays so pliny's
// components that read the theme keep working, but the theme is forced.
export function ThemeProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" forcedTheme="light" enableColorScheme={false}>
      {children}
    </ThemeProvider>
  )
}
