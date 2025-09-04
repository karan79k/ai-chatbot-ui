"use client"

import { useApp } from "@/context/app-context"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ModelSelector() {
  const { models, modelsLoading, selectedModel, setSelectedModel } = useApp()

  return (
    <div className="space-y-2">
      <label htmlFor="model" className="text-sm font-medium">
        Model
      </label>
      <Select value={selectedModel} onValueChange={setSelectedModel}>
        <SelectTrigger id="model" aria-label="Model selector">
          <SelectValue placeholder={modelsLoading ? "Loading..." : "Choose model"} />
        </SelectTrigger>
        <SelectContent>
          {models?.map((m) => (
            <SelectItem value={m.id} key={m.id}>
              {m.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">Pick a model to run your prompt.</p>
    </div>
  )
}
