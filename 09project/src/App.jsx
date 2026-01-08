import { useEffect, useState } from 'react'
import './App.css'

// Import your custom ThemeProvider context
import { ThemeProvider } from './context/theme'

// Components
import ThemeBtn from './Components/ThemeBtn'
import Card from './Components/Card'

function App() {
  // State to manage theme: "light" or "dark"
  const [themeMode, setThemeMode] = useState("light")

  // Function to switch to light mode
  const lightTheme = () => {
    setThemeMode("light")
  }

  // Function to switch to dark mode
  const darkTheme = () => {
    setThemeMode("dark")
  }

  // Effect hook to actually apply the theme class to the <html> tag
  useEffect(() => {
    // Remove any existing theme class from <html>
    document.querySelector('html').classList.remove("light", "dark")
    // Add the currently selected theme class
    document.querySelector('html').classList.add(themeMode)
  }, [themeMode])

  return (
    // Wrapping the entire UI inside ThemeProvider
    // So that any child component (like ThemeBtn or Card) can access the theme context
    <ThemeProvider value={{ themeMode, lightTheme, darkTheme }}>
      {/* Page Layout */}
      <div className="flex flex-wrap min-h-screen items-center">
        <div className="w-full">

          {/* Theme toggle button aligned to the top-right */}
          <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
            <ThemeBtn />
          </div>

          {/* Card Component Centered */}
          <div className="w-full max-w-sm mx-auto">
            <Card />
          </div>

        </div>
      </div>
    </ThemeProvider>
  )
}

export default App
