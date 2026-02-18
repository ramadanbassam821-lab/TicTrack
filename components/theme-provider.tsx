'use client'

import * as React from 'react'
import {
  ThemeProvider as NextThemesProvider,
  type ThemeProviderProps,
} from 'next-themes'

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}

/**
 * UserThemeProvider — wraps ThemeProvider with a per-user storageKey.
 * Each user's theme is stored under "theme:<email>" in localStorage,
 * so changing the theme for one user doesn't affect any other user.
 */
export function UserThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [storageKey, setStorageKey] = React.useState('theme:guest')

  React.useEffect(() => {
    const currentUser = localStorage.getItem('currentUser')
    setStorageKey(currentUser ? `theme:${currentUser}` : 'theme:guest')
  }, [])

  return (
    <NextThemesProvider {...props} storageKey={storageKey}>
      {children}
    </NextThemesProvider>
  )
}
