# AI Playground (Frontend Prototype)

A polished, frontend-only AI Playground inspired by multiple AI UIs. Built with Next.js App Router, TypeScript (strict), Tailwind, shadcn/ui, SWR, and Framer Motion.

## 1) Research
- OpenAI Playground — Clear parameter controls and fast model switching with immediate feedback on outputs.
- Anthropic Claude — Chat-first layout with tidy message bubbles and helpful copy/download actions per message.
- Hugging Face Spaces — Simple discovery and swapping among models with concise demos.
- Microsoft Copilot Lab — Prompt templates and learn-by-examples sidebar that accelerates prompt iteration.
- Perplexity-like Chat — Minimal dark aesthetic, keyboard-first input, and crisp focus states.

Chosen features (combined): model selector, temperature/max-tokens sliders, prompt templates (save/load), chat with copy & JSON download, theme toggle persisted, loading/error/empty states, keyboard accessibility.

## 2) Design
Figma mockup (replace with your link): https://www.figma.com/file/placeholder/ai-playground

Tailwind token mapping:
- Colors (4 total): primary (blue), neutrals (background/foreground/muted), accent (emerald) — using shadcn tokens.
- Typography: Geist `font-sans` for headings/body; body `text-sm` `leading-6`, headings `font-semibold`.
- Spacing: 4/6/8/12 rhythm; use `gap-2/4/6` in flex/grid.
- Motion: Framer Motion fade/slide for panels and bubbles; `transition-colors` for hover/focus.

Mockup → code:
- Top bar → `components/header.tsx`
- Left panel → `components/sidebar/*`
- Chat area → `components/chat/*`
- Input bar → `components/prompt/prompt-input.tsx`

## 3) Development
- Mock API routes: `/api/models`, `/api/templates` with simulated latency.
- State: `context/app-context.tsx` stores model, params, messages, saved templates via `useLocalStorage`.
- Accessibility: ARIA labels, focus rings, Cmd/Ctrl+Enter to send.
- Responsive: Sidebar hidden on mobile; chat fills screen.
- Known limitations: Responses are simulated only; Storybook config included for local use.

## Storybook
A minimal `.storybook` and stories for Button, Slider, Modal, and ChatBubble are provided in `stories/`.

## Assets
Reference screenshots are stored in `public/images/` and mirrored from the provided URLs.
