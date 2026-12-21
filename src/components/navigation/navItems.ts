import type { Messages } from '@/i18n/locales/pt-BR'
import type { SectionId } from '@/lib/routes'
import { experience } from '@/data/experience/experience'

/** Homepage sections in the navigation. Experience appears only once it has content. */
export function navItems(t: Messages): { id: SectionId; label: string }[] {
  const items: { id: SectionId; label: string }[] = [
    { id: 'about', label: t.nav.about },
    { id: 'projects', label: t.nav.projects },
    { id: 'experience', label: t.nav.experience },
    { id: 'skills', label: t.nav.skills },
    { id: 'contact', label: t.nav.contact }
  ]
  return experience.length > 0 ? items : items.filter((i) => i.id !== 'experience')
}
