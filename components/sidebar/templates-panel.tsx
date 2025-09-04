"use client"

import { useApp } from "@/context/app-context"
import { Button } from "@/components/ui/button"
import { Plus, Save, FolderOpen } from "lucide-react"
import type { Template } from "@/lib/types"
import { useState } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

export function TemplatesPanel({ onLoadTemplate }: { onLoadTemplate: (t: Template) => void }) {
  const { templates, savedTemplates, setSavedTemplates } = useApp()
  const [newName, setNewName] = useState("")
  const [newContent, setNewContent] = useState("")

  const all = [...(templates ?? []), ...savedTemplates]

  return (
    <div className="space-y-3" aria-label="Templates">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Templates</h3>
        <Dialog>
          <DialogTrigger asChild>
            <Button size="icon" variant="ghost" aria-label="Create template">
              <Plus className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Save Template</DialogTitle>
            </DialogHeader>
            <div className="space-y-3">
              <input
                aria-label="Template name"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                placeholder="Name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
              />
              <Textarea
                aria-label="Template content"
                placeholder="Your prompt content…"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                rows={6}
              />
              <Button
                onClick={() => {
                  if (!newName.trim()) return
                  const t: Template = { id: crypto.randomUUID(), name: newName.trim(), content: newContent }
                  setSavedTemplates([t, ...savedTemplates])
                  setNewName("")
                  setNewContent("")
                }}
              >
                <Save className="h-4 w-4 mr-2" /> Save
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {all.map((t) => (
          <Button
            key={t.id}
            variant="secondary"
            className="justify-start"
            onClick={() => onLoadTemplate(t)}
            aria-label={`Load template ${t.name}`}
          >
            <FolderOpen className="h-4 w-4 mr-2" />
            <span className="truncate">{t.name}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}
