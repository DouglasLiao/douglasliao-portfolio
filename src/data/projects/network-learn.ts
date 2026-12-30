import type { Project } from '@/types'
import { networkLearnSystem } from './systems/network-learn'
import { networkLearnFlows } from './systems/network-learn-flows'

/**
 * Evidence: github.com/DouglasLiao/network-learn (branch main, commit a78c058), read on 2026-12-29.
 * Counts (7 journeys, 37 simulators, 23 ADRs) come from README.md and docs/adr.
 */
export const networkLearn: Project = {
  slug: 'network-learn',
  name: 'Redes Interativas',
  repository: { owner: 'DouglasLiao', name: 'network-learn', branch: 'main' },
  category: {
    pt: 'Frontend · 3D · Educação',
    en: 'Frontend · 3D · Education'
  },
  tagline: {
    pt: 'Site para aprender redes de computadores vendo a rede funcionar: uma cena 3D segue a requisição camada por camada, e cada camada abre um simulador que se pode quebrar e consertar.',
    en: 'A site to learn computer networking by watching the network work: a 3D scene follows a request layer by layer, and each layer opens a simulator you can break and fix.'
  },
  cardTechnologies: [
    'TypeScript',
    'Next.js',
    'React',
    'React Three Fiber',
    'three.js',
    'Tailwind CSS',
    'next-intl'
  ],
  overview: {
    pt: 'Redes Interativas conta sete jornadas com rolagem: a página aberta no navegador, o ping, o Wi-Fi, o e-mail, a voz, o vídeo e a VPN. Em cada uma, a cena 3D leva um pacote de um aparelho a outro, e cada parada abre uma lição com simulador, abas e três missões. São 37 simuladores, em português e em inglês. O conteúdo se apoia em Kurose e Ross e em Forouzan, com textos e desenhos próprios. Não há servidor nem cadastro: o progresso fica no navegador.',
    en: 'Redes Interativas tells seven scrolling journeys: a page opened in the browser, ping, Wi-Fi, e-mail, voice, video and VPN. In each one, the 3D scene carries a packet from one device to another, and every stop opens a lesson with a simulator, tabs and three missions. There are 37 simulators, in Portuguese and English. The content builds on Kurose and Ross and on Forouzan, with original text and drawings. There is no server and no sign-up: progress stays in the browser.'
  },
  problem: {
    pt: 'Redes se aprendem em diagramas parados, mas o que importa acontece no tempo: um segmento perdido, uma janela que encolhe, um pacote preso num laço. Um simulador que ensina precisa seguir as regras do protocolo de verdade, e não uma animação pronta, e continuar acessível quando o WebGL falha, para quem usa teclado ou leitor de tela.',
    en: 'Networking is taught with still diagrams, but what matters happens over time: a lost segment, a shrinking window, a packet stuck in a loop. A simulator that teaches has to follow the real protocol rules rather than a canned animation, and stay accessible when WebGL fails and for keyboard and screen-reader users.'
  },
  objectives: {
    pt: [
      'Mostrar cada camada com um simulador que se pode mexer, quebrar e consertar.',
      'Manter as regras dos protocolos em motores puros, testados sem navegador e com sorte reproduzível.',
      'Ter texto e controles em HTML sobre a cena, para que teclado, leitor de tela e zoom funcionem.',
      'Gerar todas as páginas no build, em dois idiomas, sem servidor de dados.',
      'Testar no navegador, contra a imagem de produção, que cada missão pode ser cumprida.'
    ],
    en: [
      'Show each layer with a simulator you can change, break and fix.',
      'Keep protocol rules in pure engines, tested without a browser and with reproducible randomness.',
      'Put text and controls in HTML over the scene, so keyboard, screen readers and zoom work.',
      'Generate every page at build time, in two languages, with no data server.',
      'Test in the browser, against the production image, that every mission can be completed.'
    ]
  },
  architecture: {
    summary: {
      pt: 'Next.js com páginas estáticas em app/[locale]. O código se divide em camadas com dependências num só sentido, conferidas pelo ESLint: constants, engines (motores dos protocolos, sem React nem three.js), lib, hooks, scenes (tudo que é 3D, com React Three Fiber), content, components e app. A cena das jornadas fica num layout comum que sobrevive à troca de página, com um mapa por jornada lado a lado. Os textos ficam em JSON por idioma, lidos com next-intl.',
      en: 'Next.js with static pages under app/[locale]. The code is split into layers with one-way dependencies, enforced by ESLint: constants, engines (protocol rules, no React or three.js), lib, hooks, scenes (all 3D, with React Three Fiber), content, components and app. The journey scene lives in a shared layout that survives page changes, with one map per journey side by side. Texts live in JSON per language, read with next-intl.'
    },
    system: networkLearnSystem,
    flows: networkLearnFlows,
    diagrams: [
      {
        title: { pt: 'Como um simulador roda', en: 'How a simulator runs' },
        caption: {
          pt: 'O motor manda; a cena e os painéis só mostram o estado dele, em dois ritmos. Nenhuma regra de protocolo fica na interface.',
          en: 'The engine is in charge; the scene and panels only show its state, at two rates. No protocol rule lives in the UI.'
        },
        steps: [
          {
            label: 'useAnimationLoop',
            detail: {
              pt: 'Avança o motor a cada quadro, no máximo 0,1 s por passo',
              en: 'Advances the engine every frame, at most 0.1 s per step'
            },
            level: 'implemented'
          },
          {
            label: { pt: 'Motor', en: 'Engine' },
            detail: {
              pt: 'Regras do protocolo, com gerador de sorte com semente',
              en: 'Protocol rules, with a seeded random generator'
            },
            level: 'implemented'
          },
          {
            label: { pt: 'Cena 3D', en: '3D scene' },
            detail: { pt: 'Lê as posições a cada quadro', en: 'Reads positions every frame' },
            level: 'implemented'
          },
          {
            label: { pt: 'Painéis', en: 'Panels' },
            detail: {
              pt: 'Atualizam a cada 80 ms, com avisos para leitores de tela',
              en: 'Refresh every 80 ms, with screen-reader announcements'
            },
            level: 'implemented'
          },
          {
            label: 'completeMission',
            detail: {
              pt: 'A lição observa o estado e grava a missão no localStorage',
              en: 'The lesson watches the state and stores the mission in localStorage'
            },
            level: 'implemented'
          }
        ]
      }
    ]
  },
  stack: [
    {
      label: { pt: 'Aplicação', en: 'Application' },
      items: ['Next.js 16', 'React 19', 'TypeScript', 'next-intl']
    },
    {
      label: { pt: '3D', en: '3D' },
      items: ['three.js', 'React Three Fiber', 'drei']
    },
    { label: { pt: 'Estilo', en: 'Styling' }, items: ['Tailwind CSS 4'] },
    {
      label: { pt: 'Qualidade', en: 'Quality' },
      items: ['Vitest', 'Playwright', 'axe-core', 'ESLint']
    },
    {
      label: { pt: 'Infraestrutura', en: 'Infrastructure' },
      items: ['Docker Compose', 'Make']
    }
  ],
  features: [
    {
      label: {
        pt: 'Sete lições por camada, da Aplicação à Física, cada uma com simulador e três missões',
        en: 'Seven lessons by layer, from Application to Physical, each with a simulator and three missions'
      },
      level: 'implemented',
      source: { path: 'docs/licoes.md' }
    },
    {
      label: {
        pt: 'Seis jornadas extras com mapa e lições próprios: ping, Wi-Fi, e-mail, voz, vídeo e VPN',
        en: 'Six more journeys with their own map and lessons: ping, Wi-Fi, e-mail, voice, video and VPN'
      },
      level: 'implemented',
      source: { path: 'src/scenes/journey/maps' }
    },
    {
      label: {
        pt: 'Motores dos protocolos (TCP Reno, Dijkstra e vetor de distâncias, CRC, ARP, DHCP e outros) sem React nem three.js',
        en: 'Protocol engines (TCP Reno, Dijkstra and distance vector, CRC, ARP, DHCP and more) with no React or three.js'
      },
      level: 'implemented',
      source: { path: 'src/engines' }
    },
    {
      label: {
        pt: 'Português e inglês no endereço (/ping e /en/ping), com os textos em JSON',
        en: 'Portuguese and English in the URL (/ping and /en/ping), with texts in JSON'
      },
      level: 'implemented',
      source: { path: 'docs/adr/0022-idiomas-no-endereco.md' }
    },
    {
      label: {
        pt: 'Progresso das missões no navegador, sem cadastro nem servidor',
        en: 'Mission progress kept in the browser, with no sign-up or server'
      },
      level: 'implemented',
      source: { path: 'src/lib/progress.ts' }
    },
    {
      label: {
        pt: 'Cena que some com aviso quando o WebGL falta; textos, controles e missões continuam',
        en: 'The scene hides with a notice when WebGL is missing; text, controls and missions keep working'
      },
      level: 'implemented',
      source: { path: 'docs/adr/0006-html-sobre-a-cena.md' }
    }
  ],
  decisions: [
    {
      title: {
        pt: 'Motores de simulação sem React',
        en: 'Simulation engines without React'
      },
      context: {
        pt: 'Os simuladores ensinam protocolos. Um erro de regra ensina errado, e regras misturadas à interface são difíceis de testar.',
        en: 'The simulators teach protocols. A wrong rule teaches the wrong thing, and rules mixed into the UI are hard to test.'
      },
      decision: {
        pt: 'Cada lição tem um motor em src/engines, sem React nem three.js, com testes ao lado e aleatoriedade com semente. A cena e os painéis só mostram o estado dele.',
        en: 'Each lesson has an engine in src/engines, with no React or three.js, tests next to it and seeded randomness. The scene and panels only show its state.'
      },
      tradeoff: {
        pt: 'A cena lê o motor a cada quadro e os painéis em ritmo menor, o que exige cuidado para não mudar o motor durante a renderização do React.',
        en: 'The scene reads the engine every frame and the panels at a slower rate, which takes care not to change the engine during a React render.'
      },
      source: { path: 'docs/adr/0005-motores-puros.md' }
    },
    {
      title: {
        pt: 'Texto e controles em HTML, sobre a cena',
        en: 'Text and controls in HTML, over the scene'
      },
      context: {
        pt: 'Texto desenhado no WebGL não usa as fontes da página, não é lido por leitores de tela e não recebe foco. E o WebGL pode falhar.',
        en: 'Text drawn in WebGL does not use the page fonts, is not read by screen readers and cannot take focus. And WebGL can fail.'
      },
      decision: {
        pt: 'Rótulos e controles são elementos HTML posicionados sobre a cena a cada quadro. O canvas fica fora da leitura de tela, e todo estado importante aparece também em texto.',
        en: 'Labels and controls are HTML elements positioned over the scene every frame. The canvas is hidden from screen readers, and every important state also appears as text.'
      },
      tradeoff: {
        pt: 'Os rótulos não ficam atrás de objetos 3D, então as posições precisam evitar sobreposição.',
        en: 'Labels never sit behind 3D objects, so their positions must avoid overlaps.'
      },
      source: { path: 'docs/adr/0006-html-sobre-a-cena.md' }
    },
    {
      title: {
        pt: 'Um mundo só, com um mapa por jornada',
        en: 'One world, with one map per journey'
      },
      context: {
        pt: 'Cada página criava a própria cena, então trocar de jornada parecia só trocar o texto. Uma cena que nasce e morre com a página não atravessa de uma para outra.',
        en: 'Each page created its own scene, so switching journeys felt like switching text. A scene born and destroyed with the page cannot travel from one to the next.'
      },
      decision: {
        pt: 'A cena fica num layout comum que sobrevive à troca de página, com todos os mapas lado a lado. Entre jornadas, a câmera se afasta, gira e segue para o lado.',
        en: 'The scene lives in a shared layout that survives page changes, with every map side by side. Between journeys, the camera pulls back, turns and moves sideways.'
      },
      tradeoff: {
        pt: 'Criar uma jornada passa a exigir um mapa e quatro cores, além das paradas.',
        en: 'A new journey now needs a map and four colours, besides its stops.'
      },
      source: { path: 'docs/adr/0019-um-mundo-com-quatro-mapas.md' }
    },
    {
      title: {
        pt: 'Testes no navegador contra a imagem de produção',
        en: 'Browser tests against the production image'
      },
      context: {
        pt: 'Os testes dos motores não garantem que uma missão possa ser cumprida na tela, e esperas fixas deixariam testes de simulações em tempo real lentos e instáveis.',
        en: 'Engine tests do not prove a mission can be completed on screen, and fixed waits would make tests of real-time simulations slow and flaky.'
      },
      decision: {
        pt: 'Playwright em Docker contra a imagem de produção. Cada teste cumpre as missões como uma pessoa faria e aguarda algo visível, nunca um tempo fixo.',
        en: 'Playwright in Docker against the production image. Each test completes the missions as a person would and waits for something visible, never a fixed time.'
      },
      tradeoff: {
        pt: 'A cena é desenhada pelo processador nos testes, então eles rodam em no máximo quatro processos, e só o Chromium é coberto.',
        en: 'The scene is rendered on the CPU in tests, so they run in at most four workers, and only Chromium is covered.'
      },
      source: { path: 'docs/adr/0010-testes-contra-producao.md' }
    }
  ],
  challenges: {
    pt: [
      'Manter a animação fiel ao que o motor calculou, e não a uma sequência pronta.',
      'Atualizar a cena a cada quadro sem renderizar o React a cada quadro.',
      'Posicionar rótulos HTML sobre a cena sem que cubram o pacote nem uns aos outros.',
      'Simplificar protocolos para ensinar sem ensinar errado, avisando na lição o que foi simplificado.'
    ],
    en: [
      'Keeping the animation faithful to what the engine computed, not to a canned sequence.',
      'Updating the scene every frame without re-rendering React every frame.',
      'Placing HTML labels over the scene without covering the packet or each other.',
      'Simplifying protocols to teach without teaching the wrong thing, and saying in each lesson what was simplified.'
    ]
  },
  testing: {
    summary: {
      pt: 'O `make check` roda ESLint, TypeScript, os testes dos motores com Vitest e os testes no navegador com Playwright, contra a imagem de produção. O axe confere WCAG 2.2 AA em todas as lições, no desktop e no celular.',
      en: '`make check` runs ESLint, TypeScript, the engine tests with Vitest and the browser tests with Playwright against the production image. axe checks WCAG 2.2 AA on every lesson, on desktop and mobile.'
    },
    items: [
      {
        label: {
          pt: 'Testes dos motores ao lado de cada um, com casos repetíveis por semente',
          en: 'Engine tests next to each engine, with cases made repeatable by seeds'
        },
        level: 'implemented',
        source: { path: 'src/engines/transport/simulation.test.ts' }
      },
      {
        label: {
          pt: 'Testes no navegador que cumprem as três missões de cada lição',
          en: 'Browser tests that complete the three missions of every lesson'
        },
        level: 'implemented',
        source: { path: 'e2e/lessons' }
      },
      {
        label: {
          pt: 'Teste da paleta: nenhuma cor fora de colors.css',
          en: 'Palette test: no colour outside colors.css'
        },
        level: 'implemented',
        source: { path: 'src/styles/colors.test.ts' }
      },
      {
        label: {
          pt: 'Testes dos idiomas e dos cabeçalhos de segurança (CSP)',
          en: 'Language and security header (CSP) tests'
        },
        level: 'implemented',
        source: { path: 'e2e/headers.spec.ts' }
      }
    ]
  },
  status: {
    summary: {
      pt: 'As sete jornadas planejadas estão prontas, com três missões por lição. Novas jornadas podem sair do que ficou de fora dos livros.',
      en: 'The seven planned journeys are done, with three missions per lesson. New journeys may come from what the books cover and the site does not yet.'
    },
    items: [
      {
        label: {
          pt: 'Sete jornadas e 37 simuladores, em português e inglês',
          en: 'Seven journeys and 37 simulators, in Portuguese and English'
        },
        level: 'implemented',
        source: { path: 'README.md' }
      },
      {
        label: {
          pt: '23 decisões de arquitetura registradas em ADRs',
          en: '23 architecture decisions recorded as ADRs'
        },
        level: 'documented',
        source: { path: 'docs/adr/README.md' }
      },
      {
        label: {
          pt: 'Novas jornadas a partir dos capítulos ainda não cobertos',
          en: 'New journeys from chapters not yet covered'
        },
        level: 'planned',
        source: { path: 'docs/roteiro.md' }
      }
    ]
  },
  future: {
    pt: [
      'Novas jornadas a partir dos capítulos de Kurose e Forouzan que ficaram de fora.',
      'Testes em Firefox e Safari, além do Chromium.',
      'Novas missões substituindo as que ensinam algo parecido, para continuarem três por lição.'
    ],
    en: [
      'New journeys from the Kurose and Forouzan chapters left out so far.',
      'Tests on Firefox and Safari, besides Chromium.',
      'New missions replacing ones that teach something similar, so each lesson keeps three.'
    ]
  }
}
