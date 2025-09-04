"use client"

import { Button } from "@/components/ui/button"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useApp } from "@/context/app-context"

export function Header() {
  const { theme, setTheme } = useTheme()
  const { toggleSidebar } = useApp()
  const toggle = () => setTheme(theme === "dark" ? "light" : "dark")

  return (
    <header className="w-full border-b bg-background/60 backdrop-blur supports-[backdrop-filter]:bg-background/40 sticky top-0 z-10">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            aria-label="Open menu"
            onClick={toggleSidebar}
            className="rounded-md p-2 hover:bg-muted focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <div className="h-1 w-6 bg-foreground rounded-sm" />
            <div className="h-1 w-4 bg-foreground rounded-sm mt-1" />
            <div className="h-1 w-5 bg-foreground rounded-sm mt-1" />
          </button>
          <h1 className="text-lg md:text-xl font-semibold text-pretty">AI Playground</h1>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={toggle}
            className="rounded-full cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </div>
      </div>
    </header>
  )
}
