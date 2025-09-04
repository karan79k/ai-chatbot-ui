"use client"

import { useApp } from "@/context/app-context"
import { Slider } from "@/components/ui/slider"
import { motion } from "framer-motion"

export function ParametersPanel() {
  const { params, setParams } = useApp()
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
      aria-label="Parameters"
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Temperature</label>
          <span className="text-xs text-muted-foreground">{params.temperature.toFixed(2)}</span>
        </div>
        <Slider
          aria-label="Temperature"
          min={0}
          max={1}
          step={0.01}
          value={[params.temperature]}
          onValueChange={(v) => setParams({ ...params, temperature: v[0] ?? 0 })}
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="text-sm font-medium">Max tokens</label>
          <span className="text-xs text-muted-foreground">{params.maxTokens}</span>
        </div>
        <Slider
          aria-label="Max tokens"
          min={64}
          max={4096}
          step={32}
          value={[params.maxTokens]}
          onValueChange={(v) => setParams({ ...params, maxTokens: v[0] ?? 1024 })}
        />
      </div>
    </motion.div>
  )
}
