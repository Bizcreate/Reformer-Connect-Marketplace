// app/(shared)/lists/pilates.ts
export const PILATES_LEVELS = ["MAT", "REFORMER", "COMPREHENSIVE", "ADVANCED"] as const
export type PilatesLevel = (typeof PILATES_LEVELS)[number]

export const PILATES_EQUIPMENT = [
  "REFORMER", "CADILLAC", "CHAIR", "TOWER", "WUNDA", "BARRELS", "MAT",
] as const

export const CLASS_TYPES = [
  "Reformer - Foundations",
  "Reformer - All Levels",
  "Reformer - Advanced",
  "Mat",
  "Tower",
  "Cadillac",
  "Prenatal-friendly",
  "Private / Duet",
  "Class Cover / On-call",
] as const

export const EXTRA_DISCIPLINES = ["Yoga", "Barre"] as const
