import type { EducationEntry, ExperienceEntry } from '@/types'

/**
 * Confirmed employment history only. The Experience section and its navigation link
 * are hidden while this list is empty, so nothing unverified is ever published.
 *
 * Example entry:
 * {
 *   organization: 'Company',
 *   role: { pt: 'Engenheiro de Software', en: 'Software Engineer' },
 *   start: '2024-01',
 *   end: null,
 *   responsibilities: { pt: ['...'], en: ['...'] },
 *   technologies: ['Python'],
 * }
 */
export const experience: ExperienceEntry[] = []

/** Confirmed academic background only. Hidden while empty. */
export const education: EducationEntry[] = []
