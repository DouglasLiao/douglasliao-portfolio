import type { FlowMap } from '@/types'

/**
 * Sources: docs/arquitetura.md (the "Camadas" diagram and table, and "Como a jornada se
 * comporta"), docs/adr/0012-camadas-do-codigo.md, docs/adr/0016-parada-como-estado.md,
 * docs/adr/0019-um-mundo-com-quatro-mapas.md, eslint.config.mjs (import rules), src/hooks,
 * src/scenes/journey and src/scenes/shared/labels.ts.
 */
export const networkLearnFlows: FlowMap[] = [
  {
    title: { pt: 'Mapa do repositório', en: 'Repository map' },
    map: {
      caption: {
        pt: 'As pastas de src e quem importa quem. O ESLint recusa um import no sentido contrário; só tipos podem vir de qualquer lugar.',
        en: 'The folders under src and who imports whom. ESLint rejects an import in the opposite direction; only types may come from anywhere.'
      },
      nodes: [
        {
          id: 'app',
          label: 'app',
          kind: 'gateway',
          detail: {
            pt: 'Rotas em [locale] e a página 404',
            en: 'Routes under [locale] and the 404 page'
          },
          level: 'implemented',
          position: { x: 360, y: 0 }
        },
        {
          id: 'components',
          label: 'components',
          kind: 'frontend',
          detail: {
            pt: 'Controles e painéis por tema; sem three.js',
            en: 'Controls and panels per topic; no three.js'
          },
          level: 'implemented',
          position: { x: 180, y: 180 }
        },
        {
          id: 'content',
          label: 'content',
          kind: 'datastore',
          detail: {
            pt: 'Jornadas, lições, missões e exemplos',
            en: 'Journeys, lessons, missions and examples'
          },
          level: 'implemented',
          position: { x: 540, y: 180 }
        },
        {
          id: 'hooks',
          label: 'hooks',
          kind: 'service',
          detail: {
            pt: 'Um por arquivo; liga cada motor ao React',
            en: 'One per file; binds each engine to React'
          },
          level: 'implemented',
          position: { x: 0, y: 360 }
        },
        {
          id: 'scenes',
          label: 'scenes',
          kind: 'frontend',
          detail: {
            pt: 'Tudo que é 3D: mapas, palcos e peças',
            en: 'Everything 3D: maps, stages and parts'
          },
          level: 'implemented',
          position: { x: 360, y: 360 }
        },
        {
          id: 'engines',
          label: 'engines',
          kind: 'service',
          detail: {
            pt: 'Regras dos protocolos, com testes ao lado',
            en: 'Protocol rules, with tests beside them'
          },
          level: 'implemented',
          position: { x: 0, y: 540 }
        },
        {
          id: 'lib',
          label: 'lib',
          kind: 'service',
          detail: {
            pt: 'Progresso, cores e endereço por idioma',
            en: 'Progress, colours and address per language'
          },
          level: 'implemented',
          position: { x: 360, y: 540 }
        },
        {
          id: 'constants',
          label: 'constants',
          kind: 'datastore',
          detail: {
            pt: 'Valores fixos, um arquivo por tema',
            en: 'Fixed values, one file per topic'
          },
          level: 'implemented',
          position: { x: 180, y: 720 }
        }
      ],
      edges: [
        {
          id: 'app-components',
          source: 'app',
          target: 'components',
          label: { pt: 'Monta as páginas', en: 'Builds the pages' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'app-content',
          source: 'app',
          target: 'content',
          label: { pt: 'Lista as rotas', en: 'Lists the routes' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'components-content',
          source: 'components',
          target: 'content',
          label: { pt: 'Lições e missões', en: 'Lessons and missions' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'components-hooks',
          source: 'components',
          target: 'hooks',
          label: { pt: 'Estado', en: 'State' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'components-scenes',
          source: 'components',
          target: 'scenes',
          label: { pt: 'Cena da lição', en: 'Lesson scene' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'hooks-engines',
          source: 'hooks',
          target: 'engines',
          label: { pt: 'Motores', en: 'Engines' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'hooks-lib',
          source: 'hooks',
          target: 'lib',
          label: { pt: 'Progresso', en: 'Progress' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'scenes-engines',
          source: 'scenes',
          target: 'engines',
          label: { pt: 'Posições', en: 'Positions' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'scenes-lib',
          source: 'scenes',
          target: 'lib',
          label: { pt: 'Cores', en: 'Colours' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'engines-constants',
          source: 'engines',
          target: 'constants',
          label: { pt: 'Valores', en: 'Values' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'lib-constants',
          source: 'lib',
          target: 'constants',
          label: { pt: 'Valores', en: 'Values' },
          mode: 'sync',
          level: 'implemented'
        }
      ]
    }
  },
  {
    title: { pt: 'Fluxo de uma parada da jornada', en: 'Flow of a journey stop' },
    map: {
      caption: {
        pt: 'A parada atual é um estado, medido pela rolagem: clique no menu, roda do mouse e teclado chegam ao mesmo resultado. A cena só reage a ela.',
        en: 'The current stop is a state, measured from scrolling: a menu click, the mouse wheel and the keyboard reach the same result. The scene only reacts to it.'
      },
      nodes: [
        {
          id: 'reader',
          label: { pt: 'Leitor', en: 'Reader' },
          kind: 'actor',
          detail: {
            pt: 'Rola, clica no menu ou usa o teclado',
            en: 'Scrolls, clicks the menu or uses the keyboard'
          },
          position: { x: 0, y: 0 }
        },
        {
          id: 'active',
          label: 'useActiveStop',
          kind: 'service',
          detail: {
            pt: 'Parada = seção no meio da tela',
            en: 'Stop = section at the middle of the screen'
          },
          level: 'implemented',
          position: { x: 360, y: 0 }
        },
        {
          id: 'settled',
          label: 'useSettledScroll',
          kind: 'service',
          detail: {
            pt: 'Completa a rolagem que parou no meio',
            en: 'Finishes a scroll that stopped midway'
          },
          level: 'implemented',
          position: { x: 720, y: 0 }
        },
        {
          id: 'map',
          label: 'maps/<journey>.ts',
          kind: 'datastore',
          detail: {
            pt: 'Tomada, trajeto do pacote e destaques',
            en: 'Camera shot, packet path and highlights'
          },
          level: 'implemented',
          position: { x: 360, y: 200 }
        },
        {
          id: 'address',
          label: { pt: 'Endereço', en: 'Address' },
          kind: 'datastore',
          detail: { pt: 'Acompanha a parada', en: 'Follows the stop' },
          level: 'implemented',
          position: { x: 720, y: 200 }
        },
        {
          id: 'director',
          label: 'Director',
          kind: 'frontend',
          detail: {
            pt: 'Única peça que move a câmera (flight.ts)',
            en: 'The only part that moves the camera (flight.ts)'
          },
          level: 'implemented',
          position: { x: 0, y: 400 }
        },
        {
          id: 'packet',
          label: 'Packet',
          kind: 'frontend',
          detail: {
            pt: 'Posição calculada pelo tempo (timeline.ts)',
            en: 'Position computed from time (timeline.ts)'
          },
          level: 'implemented',
          position: { x: 360, y: 400 }
        },
        {
          id: 'labels',
          label: 'LabelProjector',
          kind: 'frontend',
          detail: {
            pt: 'Placas HTML que não cobrem o pacote',
            en: 'HTML labels that never cover the packet'
          },
          level: 'implemented',
          position: { x: 720, y: 400 }
        }
      ],
      edges: [
        {
          id: 'reader-active',
          source: 'reader',
          target: 'active',
          label: { pt: 'Rolagem', en: 'Scroll' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'active-settled',
          source: 'active',
          target: 'settled',
          label: { pt: 'Parou entre seções', en: 'Stopped between sections' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'active-map',
          source: 'active',
          target: 'map',
          label: { pt: 'Parada atual', en: 'Current stop' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'active-address',
          source: 'active',
          target: 'address',
          label: { pt: 'Atualiza', en: 'Updates' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'map-director',
          source: 'map',
          target: 'director',
          label: { pt: 'Tomada', en: 'Shot' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'map-packet',
          source: 'map',
          target: 'packet',
          label: { pt: 'Trajeto', en: 'Path' },
          mode: 'sync',
          level: 'implemented'
        },
        {
          id: 'packet-labels',
          source: 'packet',
          target: 'labels',
          label: { pt: 'Acende a placa', en: 'Lights the label' },
          mode: 'sync',
          level: 'implemented'
        }
      ]
    }
  }
]
