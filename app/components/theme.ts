// shared colours, sizes and small helpers used by all the components
import type { Story } from "../stories"

export const BG = "linear-gradient(180deg, #27304d 0%, #36426a 48%, #2a3352 100%)"
export const PAPER = "#f6f1e7"
export const INK = "#2a2f45"
export const FLIP_MS = 800 // how long one page turn takes

const ACCENTS = ["#6d5dfc", "#2f7bff", "#ff5d9e", "#34c759", "#ff8a3d", "#e5484d", "#12b5a5", "#f2b705"]
export const accentOf = (index: number) => ACCENTS[index % ACCENTS.length]

export const cleanWord = (word: string) => word.replace(/[^\p{L}\p{N}]/gu, "")
export const pad = (n: number) => String(n).padStart(2, "0")
export const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
export const wordCount = (story: Story) => new Set(story.content.split(/\s+/).map(cleanWord).filter(Boolean)).size

// the clicked word (index = its position in the text, -1 when picked from the word list)
export type ActiveWord = { index: number; word: string } | null
export type SetActiveWord = (w: ActiveWord) => void

// a page turn in the book: from one story to another, forward (1) or back (-1)
export type Flip = { from: number; to: number; dir: 1 | -1 } | null

export type Panel = "none" | "info" | "search" | "menu" | "read"
