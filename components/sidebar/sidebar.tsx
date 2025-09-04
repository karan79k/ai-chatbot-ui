"use client"

import { ModelSelector } from "./model-selector"
import { ParametersPanel } from "./parameters-panel"
import { TemplatesPanel } from "./templates-panel"
import type { Template } from "@/lib/types"
import { motion, AnimatePresence } from "framer-motion"
import { useApp } from "@/context/app-context"
import { useEffect } from "react"

export function Sidebar({ onLoadTemplate }: { onLoadTemplate: (t: Template) => void }) {
  const { isSidebarOpen, toggleSidebar } = useApp()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const sidebar = document.getElementById("mobile-sidebar")
      const menuButton = document.querySelector("[data-menu-button]")

      if (
        window.innerWidth < 768 &&
        isSidebarOpen &&
        sidebar &&
        !sidebar.contains(event.target as Node) &&
        !menuButton?.contains(event.target as Node)
      ) {
        toggleSidebar()
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [isSidebarOpen, toggleSidebar])

  return (
    <>
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={toggleSidebar}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSidebarOpen && (
          <motion.aside
            id="mobile-sidebar"
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-80 border-r bg-background z-50 px-4 py-6 gap-6 flex flex-col md:relative md:z-auto"
          >
            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <ModelSelector />
              <ParametersPanel />
              <TemplatesPanel onLoadTemplate={onLoadTemplate} />
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
