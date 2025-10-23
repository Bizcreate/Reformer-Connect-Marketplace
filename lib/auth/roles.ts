// lib/auth/roles.ts
export type Role = "INSTRUCTOR" | "STUDIO";

export function isStudio(role: Role | null | undefined) {
  return role === "STUDIO";
}
export function isInstructor(role: Role | null | undefined) {
  return role === "INSTRUCTOR";
}
