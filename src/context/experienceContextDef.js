import { createContext, useContext } from 'react'

export const ExperienceContext = createContext(null)

export function useExperience() {
  const ctx = useContext(ExperienceContext)
  if (!ctx) {
    throw new Error('useExperience must be used inside ExperienceProvider')
  }
  return ctx
}
