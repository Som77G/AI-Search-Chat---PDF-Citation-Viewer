"use client"

import { useTheme } from "@/app/providers/ThemeProvider"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button 
  onClick={toggleTheme} 
  className="backdrop-blur-md bg-white/30 dark:bg-black/30 border border-white/20 dark:border-white/10 rounded-2xl px-5 py-2.5 text-sm font-semibold shadow-xl hover:bg-white/40 dark:hover:bg-black/40 transition-colors"
>
  {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
</button>
  )
}
