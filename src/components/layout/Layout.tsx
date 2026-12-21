import type { ReactNode } from 'react'
import { useI18n } from '@/i18n'
import { Header } from '@/components/navigation/Header'
import { Footer } from './Footer'
import { ScrollManager } from './ScrollManager'
import { DocumentMeta } from './DocumentMeta'

export function Layout({ children }: { children: ReactNode }) {
  const { t } = useI18n()
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded focus:bg-fg focus:px-3 focus:py-2 focus:text-bg"
      >
        {t.a11y.skipToContent}
      </a>
      <ScrollManager />
      <DocumentMeta />
      <Header />
      <main id="content" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Footer />
    </div>
  )
}
