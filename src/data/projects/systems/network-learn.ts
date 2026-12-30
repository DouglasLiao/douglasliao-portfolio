import type { SystemMap } from '@/types'

/**
 * Sources: docs/arquitetura.md (layers and the simulator loop), docs/adr/0005-motores-puros.md,
 * docs/adr/0008-progresso-no-navegador.md, docs/adr/0019-um-mundo-com-quatro-mapas.md,
 * docs/adr/0022-idiomas-no-endereco.md and src/lib/progress.ts. The site is static: every box
 * runs in the reader's browser except the pages, which are generated at build time.
 */
export const networkLearnSystem: SystemMap = {
  caption: {
    pt: 'Um site estático: as páginas são geradas no build e tudo o mais roda no navegador. As setas seguem o sentido das dependências que o ESLint confere.',
    en: 'A static site: pages are generated at build time and everything else runs in the browser. Arrows follow the dependency direction that ESLint enforces.'
  },
  nodes: [
    {
      id: 'reader',
      label: { pt: 'Leitor', en: 'Reader' },
      kind: 'actor',
      detail: { pt: 'Rola a jornada e abre lições', en: 'Scrolls a journey and opens lessons' },
      position: { x: 0, y: 0 }
    },
    {
      id: 'pages',
      label: { pt: 'Páginas estáticas', en: 'Static pages' },
      kind: 'frontend',
      detail: {
        pt: 'Next.js, app/[locale]: /ping e /en/ping',
        en: 'Next.js, app/[locale]: /ping and /en/ping'
      },
      level: 'implemented',
      position: { x: 360, y: 0 }
    },
    {
      id: 'messages',
      label: { pt: 'Textos', en: 'Texts' },
      kind: 'datastore',
      detail: {
        pt: 'JSON por idioma, lidos com next-intl',
        en: 'JSON per language, read with next-intl'
      },
      level: 'implemented',
      position: { x: 720, y: 0 }
    },
    {
      id: 'hooks',
      label: 'Hooks',
      kind: 'service',
      detail: {
        pt: 'Laço de animação e estado do motor',
        en: 'Animation loop and engine state'
      },
      level: 'implemented',
      position: { x: 0, y: 200 }
    },
    {
      id: 'components',
      label: { pt: 'Painéis e controles', en: 'Panels and controls' },
      kind: 'frontend',
      detail: {
        pt: 'React; atualizam a cada 80 ms',
        en: 'React; refresh every 80 ms'
      },
      level: 'implemented',
      position: { x: 360, y: 200 }
    },
    {
      id: 'progress',
      label: { pt: 'Progresso', en: 'Progress' },
      kind: 'datastore',
      detail: {
        pt: 'Missões no localStorage, sem servidor',
        en: 'Missions in localStorage, no server'
      },
      level: 'implemented',
      position: { x: 720, y: 200 }
    },
    {
      id: 'engines',
      label: { pt: 'Motores dos protocolos', en: 'Protocol engines' },
      kind: 'service',
      detail: {
        pt: 'TypeScript puro, sem React nem three.js',
        en: 'Plain TypeScript, no React or three.js'
      },
      level: 'implemented',
      position: { x: 0, y: 400 }
    },
    {
      id: 'scenes',
      label: { pt: 'Cenas 3D', en: '3D scenes' },
      kind: 'frontend',
      detail: {
        pt: 'React Three Fiber, um mapa por jornada',
        en: 'React Three Fiber, one map per journey'
      },
      level: 'implemented',
      position: { x: 360, y: 400 }
    },
    {
      id: 'content',
      label: { pt: 'Conteúdo', en: 'Content' },
      kind: 'datastore',
      detail: {
        pt: 'Lições, missões e exemplos reais',
        en: 'Lessons, missions and real examples'
      },
      level: 'implemented',
      position: { x: 720, y: 400 }
    }
  ],
  edges: [
    {
      id: 'reader-pages',
      source: 'reader',
      target: 'pages',
      label: { pt: 'Abre uma jornada ou lição', en: 'Opens a journey or lesson' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'pages-messages',
      source: 'pages',
      target: 'messages',
      label: { pt: 'Textos do idioma', en: 'Texts per language' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'pages-components',
      source: 'pages',
      target: 'components',
      label: { pt: 'Monta a lição', en: 'Renders the lesson' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'components-hooks',
      source: 'components',
      target: 'hooks',
      label: { pt: 'Lê o estado', en: 'Reads the state' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'hooks-engines',
      source: 'hooks',
      target: 'engines',
      label: { pt: 'Avança o tempo a cada quadro', en: 'Advances time every frame' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'components-scenes',
      source: 'components',
      target: 'scenes',
      label: { pt: 'Monta a cena', en: 'Mounts the scene' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'scenes-engines',
      source: 'scenes',
      target: 'engines',
      label: { pt: 'Lê as posições', en: 'Reads positions' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'components-content',
      source: 'components',
      target: 'content',
      label: { pt: 'Missões e abas', en: 'Missions and tabs' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'components-progress',
      source: 'components',
      target: 'progress',
      label: { pt: 'completeMission', en: 'completeMission' },
      mode: 'sync',
      level: 'implemented'
    }
  ]
}
