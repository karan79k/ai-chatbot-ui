"use client"

import type React from "react"

import { createContext, useContext, useMemo } from "react"
import useSWR from "swr"
import { useLocalStorage } from "@/hooks/use-local-storage"
import type { Model, Parameters, Template, ChatMessage } from "@/lib/types"

type AppState = {
  models: Model[] | undefined
  modelsLoading: boolean
  modelsError?: string
  templates: Template[] | undefined
  templatesLoading: boolean
  templatesError?: string

  selectedModel: string
  setSelectedModel: (id: string) => void

  params: Parameters
  setParams: (p: Parameters) => void

  messages: ChatMessage[]
  setMessages: (m: ChatMessage[]) => void

  savedTemplates: Template[]
  setSavedTemplates: (t: Template[]) => void

  isSidebarOpen: boolean
  setIsSidebarOpen: (open: boolean) => void
  toggleSidebar: () => void
}

const Ctx = createContext<AppState | null>(null)

const fetcher = (url: string) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error("Failed to load")
    return r.json()
  })

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { data: models, isLoading: modelsLoading, error: modelsErr } = useSWR<Model[]>("/api/models", fetcher)
  const {
    data: templates,
    isLoading: templatesLoading,
    error: templatesErr,
  } = useSWR<Template[]>("/api/templates", fetcher)

  const [selectedModel, setSelectedModel] = useLocalStorage<string>("playground:model", "gpt-4")
  const [params, setParams] = useLocalStorage<Parameters>("playground:params", { temperature: 0.7, maxTokens: 1024 })
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>("playground:messages", [])
  const [savedTemplates, setSavedTemplates] = useLocalStorage<Template[]>("playground:saved-templates", [])

  const [isSidebarOpen, setIsSidebarOpen] = useLocalStorage<boolean>("playground:sidebar-open", true)

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen)

  const value = useMemo<AppState>(
    () => ({
      models,
      modelsLoading,
      modelsError: modelsErr?.message,
      templates,
      templatesLoading,
      templatesError: templatesErr?.message,
      selectedModel,
      setSelectedModel,
      params,
      setParams,
      messages,
      setMessages,
      savedTemplates,
      setSavedTemplates,
      isSidebarOpen,
      setIsSidebarOpen,
      toggleSidebar,
    }),
    [
      models,
      modelsLoading,
      modelsErr,
      templates,
      templatesLoading,
      templatesErr,
      selectedModel,
      setSelectedModel,
      params,
      setParams,
      messages,
      setMessages,
      savedTemplates,
      setSavedTemplates,
      isSidebarOpen,
      setIsSidebarOpen,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useApp must be used within AppProvider")
  return ctx
}
