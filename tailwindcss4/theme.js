import { createContext, useContext } from "react";

// 1. Create a ThemeContext with default values (used only for dev tools / type hints)
export const ThemeContext = createContext({
    themeMode: "light",           // default value
    darkTheme: () => {},          // default noop function
    lightTheme: () => {},         // default noop function
})

// 2. Export the Provider directly from the context
export const ThemeProvider = ThemeContext.Provider

// 3. Custom hook to easily use context in child components
export default function useTheme() {
    return useContext(ThemeContext)
}
