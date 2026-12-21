import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { detectLocale, LANG_STORAGE_KEY } from '@/i18n'

function storedLocale(): string | null {
  try {
    return localStorage.getItem(LANG_STORAGE_KEY)
  } catch {
    return null
  }
}

/**
 * "/" sends visitors to their language: the stored choice, then the browser language.
 * The static HTML also carries plain links (and an inline redirect) for no-JS clients.
 */
export function RootRedirect() {
  const navigate = useNavigate()
  useEffect(() => {
    void navigate(`/${detectLocale(storedLocale(), navigator.languages ?? [navigator.language])}`, {
      replace: true
    })
  }, [navigate])
  return (
    <div className="container-page py-24">
      <h1 className="font-serif text-3xl font-semibold">Douglas Liao</h1>
      <ul className="mt-6 flex gap-6">
        <li>
          <Link to="/pt" hrefLang="pt-BR" lang="pt-BR" className="link">
            Português
          </Link>
        </li>
        <li>
          <Link to="/en" hrefLang="en" lang="en" className="link">
            English
          </Link>
        </li>
      </ul>
    </div>
  )
}
