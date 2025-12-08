import { useColorScheme } from '@/hooks/use-color-scheme';
import { colors } from "@/theme";
import { createContext, ReactNode, useContext } from "react";

type ThemeDataColors = typeof colors.light

const ThemeContext = createContext({} as ThemeDataColors)

interface ThemeProviderProps {
  children: ReactNode;
}

function ThemeProvider({ children }: ThemeProviderProps) {

  const colorsScheme = useColorScheme() ?? 'light'
  const theme = colors[colorsScheme]

  return (
    <ThemeContext.Provider value={theme}>
      { children }
    </ThemeContext.Provider>
  )
}

function useTheme() {
  const context = useContext(ThemeContext)
  return context
}

export { ThemeDataColors, ThemeProvider, useTheme };

