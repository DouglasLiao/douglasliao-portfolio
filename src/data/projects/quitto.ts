import type { Project } from '@/types'
import { quittoSystem } from './systems/quitto'

/**
 * Evidence: github.com/DouglasLiao/quitto (branch main), read on 2026-12-21.
 * Known gaps come from docs/BACKLOG.md and are shown, not hidden.
 */
export const quitto: Project = {
  slug: 'quitto',
  name: 'Quitto',
  repository: { owner: 'DouglasLiao', name: 'quitto', branch: 'main' },
  category: {
    pt: 'Full stack · Aplicações de negócio',
    en: 'Full stack · Business applications'
  },
  tagline: {
    pt: 'Folha de pagamento multiempresa para prestadores PJ: motor de cálculo puro, ciclo de vida explícito e isolamento por tenant.',
    en: 'Multi-company payroll for PJ contractors: a pure calculation engine, an explicit lifecycle and per-tenant isolation.'
  },
  cardTechnologies: [
    'Python',
    'Django',
    'DRF',
    'PostgreSQL',
    'React',
    'TypeScript',
    'TanStack Query'
  ],
  overview: {
    pt: 'Quitto calcula e acompanha os pagamentos mensais de prestadores PJ (contratos entre empresas no Brasil) para várias empresas clientes. Um Super Admin gerencia as empresas, assinaturas e padrões da plataforma; um Company Admin gerencia prestadores, regras de cálculo e folhas apenas da própria empresa. O sistema não calcula impostos.',
    en: 'Quitto computes and tracks monthly payments to PJ contractors (Brazilian company-to-company service contracts) for several client companies. A Super Admin manages companies, subscriptions and platform defaults; a Company Admin manages providers, calculation rules and payrolls of their own company only. The system does not compute taxes.'
  },
  problem: {
    pt: 'O valor pago a um prestador depende de muitas regras que interagem: proporcionalidade por dias úteis em contratações no meio do mês, horas extras, feriados, adicional noturno, DSR, faltas, atrasos, vale-transporte, adiantamento e descontos manuais. Essas regras precisam ser testáveis sem HTTP nem banco, cada empresa só pode ver os próprios dados, e uma folha fechada ou paga não pode ser alterada por engano.',
    en: 'The amount paid to a provider depends on many interacting rules: business-day proration for mid-month hiring, overtime, holidays, night-shift premium, DSR (paid weekly rest), absences, lateness, transport voucher, advance and manual discounts. Those rules must be testable without HTTP or a database, each company may only see its own data, and a closed or paid payroll must not change by mistake.'
  },
  objectives: {
    pt: [
      'Isolar as regras de cálculo em código puro, sem ORM, dentro da camada de domínio.',
      'Separar entrega HTTP, orquestração (comandos e consultas), domínio e infraestrutura, com a direção de dependência verificada por testes.',
      'Garantir isolamento por tenant em todas as consultas e comandos do Company Admin.',
      'Modelar o ciclo de vida da folha como máquina de estados explícita.',
      'Oferecer relatórios mensais, exportação CSV/Excel e envio por e-mail.'
    ],
    en: [
      'Isolate calculation rules as pure code, with no ORM, inside the domain layer.',
      'Separate HTTP delivery, orchestration (commands and queries), domain and infrastructure, with dependency direction checked by tests.',
      'Enforce tenant isolation in every Company Admin query and command.',
      'Model the payroll lifecycle as an explicit state machine.',
      'Provide monthly reports, CSV/Excel export and delivery by e-mail.'
    ]
  },
  architecture: {
    summary: {
      pt: 'Monorepo com backend Django 5.2 + DRF, frontend React 19 + Vite + MUI + TanStack Query, um design system compartilhado, uma landing page e um gateway Nginx (/api/ → backend, / → frontends). No backend, cada app com regras de negócio segue as camadas api → application (commands, queries, reports) → domain → infrastructure. Testes de AST impedem imports na direção errada.',
      en: 'A monorepo with a Django 5.2 + DRF backend, a React 19 + Vite + MUI + TanStack Query frontend, a shared design system, a landing page and an Nginx gateway (/api/ → backend, / → frontends). In the backend, every app with business rules follows api → application (commands, queries, reports) → domain → infrastructure. AST tests stop imports going the wrong way.'
    },
    system: quittoSystem,
    diagrams: [
      {
        title: { pt: 'Camadas de uma app do backend', en: 'Layers of a backend app' },
        caption: {
          pt: 'A dependência aponta para o domínio. O domínio não importa Django, DRF nem a camada de aplicação.',
          en: 'Dependencies point towards the domain. The domain does not import Django, DRF or the application layer.'
        },
        steps: [
          {
            label: 'Nginx',
            detail: { pt: 'Gateway de mesma origem', en: 'Same-origin gateway' },
            level: 'implemented'
          },
          {
            label: 'api/',
            detail: {
              pt: 'Views, serializers, URLs (entrega HTTP)',
              en: 'Views, serializers, URLs (HTTP delivery)'
            },
            level: 'implemented'
          },
          {
            label: 'application/',
            detail: { pt: 'Comandos, consultas e relatórios', en: 'Commands, queries and reports' },
            level: 'implemented'
          },
          {
            label: 'domain/',
            detail: {
              pt: 'payroll_calculator, payroll_status (código puro)',
              en: 'payroll_calculator, payroll_status (pure code)'
            },
            level: 'implemented'
          },
          {
            label: 'infrastructure/',
            detail: {
              pt: 'Modelos ORM, autenticação JWT por cookie',
              en: 'ORM models, cookie JWT authentication'
            },
            level: 'implemented'
          }
        ]
      },
      {
        title: { pt: 'Ciclo de vida da folha', en: 'Payroll lifecycle' },
        caption: {
          pt: 'Uma folha por prestador e mês. Só é editável em DRAFT. CLOSED pode voltar para DRAFT (reabrir).',
          en: 'One payroll per provider and month. Editable only in DRAFT. CLOSED can return to DRAFT (reopen).'
        },
        steps: [
          {
            label: 'DRAFT',
            detail: { pt: 'Editável e removível', en: 'Editable and deletable' },
            level: 'implemented'
          },
          {
            label: 'CLOSED',
            detail: { pt: 'close · reopen → DRAFT', en: 'close · reopen → DRAFT' },
            level: 'implemented'
          },
          {
            label: 'PAID',
            detail: { pt: 'mark_paid · estado final', en: 'mark_paid · final state' },
            level: 'implemented'
          }
        ]
      }
    ]
  },
  stack: [
    {
      label: { pt: 'Backend', en: 'Backend' },
      items: ['Python', 'Django 5.2', 'Django REST Framework', 'PostgreSQL 15', 'Redis 7']
    },
    {
      label: { pt: 'Frontend', en: 'Frontend' },
      items: ['React 19', 'TypeScript', 'Vite', 'Material UI', 'TanStack Query', 'react-intl']
    },
    {
      label: { pt: 'Testes', en: 'Testing' },
      items: ['pytest', 'factory-boy', 'Vitest', 'Cypress', 'Playwright']
    },
    {
      label: { pt: 'Infraestrutura', en: 'Infrastructure' },
      items: ['Docker Compose', 'Nginx', 'MailHog (dev)']
    }
  ],
  features: [
    {
      label: {
        pt: 'Motor de cálculo: proporcionalidade, horas extras, feriados, adicional noturno, DSR, faltas, atrasos, vale-transporte, adiantamento',
        en: 'Calculation engine: proration, overtime, holidays, night shift, DSR, absences, lateness, transport voucher, advance'
      },
      level: 'implemented',
      source: { path: 'payroll-backend/site_manage/domain/payroll_calculator.py' }
    },
    {
      label: {
        pt: 'Configuração de cálculo por empresa, criada a partir de um template',
        en: 'Per-company calculation configuration, seeded from a template'
      },
      level: 'implemented',
      source: { path: 'README.md' }
    },
    {
      label: {
        pt: 'Máquina de estados DRAFT → CLOSED → PAID',
        en: 'DRAFT → CLOSED → PAID state machine'
      },
      level: 'implemented',
      source: { path: 'payroll-backend/site_manage/domain/payroll_status.py' }
    },
    {
      label: {
        pt: 'Multiempresa com papéis Super Admin e Company Admin',
        en: 'Multi-company with Super Admin and Company Admin roles'
      },
      level: 'implemented',
      source: {
        path: 'docs/adr/0017-domain-errors-tenant-scoped-commands-and-session-hardening.md'
      }
    },
    {
      label: {
        pt: 'Relatório mensal, exportação CSV e Excel, relatório por e-mail, dashboard',
        en: 'Monthly report, CSV and Excel export, report by e-mail, dashboard'
      },
      level: 'implemented',
      source: { path: 'payroll-backend/site_manage/application' }
    },
    {
      label: {
        pt: 'Ciclo de vida com Event Sourcing (estudo, atrás de feature flag)',
        en: 'Event-sourced lifecycle (study, behind a feature flag)'
      },
      level: 'implemented',
      source: { path: 'docs/adr/0018-event-sourced-payroll-lifecycle-study.md' }
    }
  ],
  decisions: [
    {
      title: {
        pt: 'Regras de negócio fora da camada de API',
        en: 'Business rules out of the API layer'
      },
      context: {
        pt: 'Regras espalhadas em views e serializers ficam difíceis de testar e de reaproveitar em relatórios e exportações.',
        en: 'Rules spread across views and serializers are hard to test and to reuse in reports and exports.'
      },
      decision: {
        pt: 'O cálculo vive em domain/payroll_calculator.py, sem ORM. Comandos e consultas ficam em application/; a API apenas traduz HTTP. Outras apps acessam site_manage somente pela fachada integration.py.',
        en: 'The calculation lives in domain/payroll_calculator.py, with no ORM. Commands and queries live in application/; the API only translates HTTP. Other apps reach site_manage only through its integration.py facade.'
      },
      tradeoff: {
        pt: 'Mais arquivos e indireção do que uma app Django plana. Apps sem regras de negócio continuam planas de propósito.',
        en: 'More files and indirection than a flat Django app. Apps without business rules stay flat on purpose.'
      },
      source: { path: 'docs/adr/0016-business-rules-out-of-the-api-layer.md' }
    },
    {
      title: {
        pt: 'Comandos com escopo de tenant e erros de domínio',
        en: 'Tenant-scoped commands and domain errors'
      },
      context: {
        pt: 'Um Company Admin nunca pode ler ou alterar dados de outra empresa.',
        en: 'A Company Admin must never read or change another company’s data.'
      },
      decision: {
        pt: 'Toda consulta e comando recebe o escopo da empresa. Erros de domínio têm hierarquia própria e são convertidos em um envelope de erro único na API.',
        en: 'Every query and command receives the company scope. Domain errors have their own hierarchy and map to a single error envelope in the API.'
      },
      tradeoff: {
        pt: 'Cada novo caso de uso precisa declarar o escopo explicitamente.',
        en: 'Every new use case must declare its scope explicitly.'
      },
      source: {
        path: 'docs/adr/0017-domain-errors-tenant-scoped-commands-and-session-hardening.md'
      }
    },
    {
      title: { pt: 'Event Sourcing só onde há ganho', en: 'Event Sourcing only where it pays off' },
      context: {
        pt: 'Hoje ninguém sabe quem fechou ou pagou uma folha, nem quando ela foi reaberta: o status é sobrescrito.',
        en: 'Today nobody can tell who closed or paid a payroll, or when it was reopened: the status is overwritten.'
      },
      decision: {
        pt: 'Uma app separada, payroll_lifecycle, com event store (versão esperada para concorrência otimista), outbox com SKIP LOCKED e projeções de status e linha do tempo. Ela é ativada por PAYROLL_LIFECYCLE_EVENT_SOURCED sem mudar URLs nem respostas. O cálculo de valores fica fora do experimento.',
        en: 'A separate app, payroll_lifecycle, with an event store (expected version for optimistic concurrency), an outbox using SKIP LOCKED and status and timeline projections. It is switched on by PAYROLL_LIFECYCLE_EVENT_SOURCED without changing URLs or responses. Money calculation stays out of the experiment.'
      },
      tradeoff: {
        pt: 'Duas implementações da mesma transição coexistem enquanto o estudo existir.',
        en: 'Two implementations of the same transition coexist while the study exists.'
      },
      source: { path: 'docs/adr/0018-event-sourced-payroll-lifecycle-study.md' }
    },
    {
      title: {
        pt: 'Divergências travadas por testes, não corrigidas em silêncio',
        en: 'Divergences locked by tests, not silently fixed'
      },
      context: {
        pt: 'Algumas regras atuais divergem do que a documentação diz, e cada correção muda dinheiro pago.',
        en: 'Some current rules diverge from what the documentation says, and every fix changes money that is paid out.'
      },
      decision: {
        pt: 'Cada divergência (N-1 a N-7) tem um teste que descreve o comportamento atual e aguarda decisão do dono do produto.',
        en: 'Each divergence (N-1 to N-7) has a test that states the current behaviour and waits for a product-owner decision.'
      },
      tradeoff: {
        pt: 'O comportamento conhecido como questionável continua ativo até a decisão.',
        en: 'Behaviour known to be questionable stays active until the decision.'
      },
      source: { path: 'docs/BACKLOG.md' }
    }
  ],
  challenges: {
    pt: [
      'Regras de cálculo que interagem entre si, como uma contratação no meio do mês que também altera o vale-transporte.',
      'Manter o backend e a prévia de cálculo do frontend coerentes: hoje a prévia usa multiplicadores fixos e o backend lê a configuração da empresa.',
      'Introduzir Event Sourcing em uma parte do sistema sem afetar o restante nem o contrato da API.',
      'Limites de taxa por processo: sem cache compartilhado, cada worker do gunicorn conta separadamente.'
    ],
    en: [
      'Calculation rules that interact, such as a mid-month hiring that also changes the transport voucher.',
      'Keeping the backend and the frontend calculation preview consistent: the preview currently hardcodes multipliers while the backend reads the company configuration.',
      'Introducing Event Sourcing in one part of the system without affecting the rest or the API contract.',
      'Per-process rate limits: without a shared cache, each gunicorn worker counts separately.'
    ]
  },
  testing: {
    summary: {
      pt: 'As suítes rodam em containers. O backend usa Postgres efêmero em tmpfs e dados factory-boy com semente fixa. O frontend tem Vitest e Cypress; o Playwright roda ponta a ponta pelo gateway. A cobertura do frontend é baixa (10,5 % de statements, medida em 2026-12-09) e está registrada no backlog.',
      en: 'Suites run in containers. The backend uses an ephemeral Postgres on tmpfs and factory-boy data with a fixed seed. The frontend has Vitest and Cypress; Playwright runs end to end through the gateway. Frontend coverage is low (10.5% of statements, measured on 2026-12-09) and is tracked in the backlog.'
    },
    items: [
      {
        label: {
          pt: 'pytest do backend com gate de cobertura mínima no CI',
          en: 'Backend pytest with a minimum-coverage gate in CI'
        },
        level: 'implemented',
        source: { path: '.github/workflows/backend-ci.yml' }
      },
      {
        label: {
          pt: 'Testes de AST que verificam as fronteiras entre camadas e apps',
          en: 'AST tests that check layer and app boundaries'
        },
        level: 'implemented',
        source: { path: 'payroll-backend/core/tests/test_layer_boundaries.py' }
      },
      {
        label: {
          pt: 'Testes unitários e de componentes (Vitest, Cypress)',
          en: 'Unit and component tests (Vitest, Cypress)'
        },
        level: 'implemented',
        source: { path: 'payroll-frontend/vitest.config.ts' }
      },
      {
        label: {
          pt: 'E2E com Playwright pelo gateway Nginx',
          en: 'Playwright E2E through the Nginx gateway'
        },
        level: 'implemented',
        source: { path: 'payroll-frontend/playwright.config.ts' }
      }
    ]
  },
  status: {
    summary: {
      pt: 'Funcional em ambiente de desenvolvimento com Docker Compose. Não há proxy reverso de produção. Há decisões de produto em aberto e divergências conhecidas.',
      en: 'Functional in a Docker Compose development environment. There is no production reverse proxy. Product decisions are open and divergences are known.'
    },
    items: [
      {
        label: {
          pt: 'Cálculo, ciclo de vida, multiempresa, relatórios',
          en: 'Calculation, lifecycle, multi-company, reports'
        },
        level: 'implemented',
        source: { path: 'README.md' }
      },
      {
        label: { pt: 'Event Sourcing: fases 1 e 2', en: 'Event Sourcing: phases 1 and 2' },
        level: 'implemented',
        source: { path: 'docs/adr/0018-event-sourced-payroll-lifecycle-study.md' }
      },
      {
        label: {
          pt: 'Event Sourcing: fase 3 (read model NoSQL opcional)',
          en: 'Event Sourcing: phase 3 (optional NoSQL read model)'
        },
        level: 'planned',
        source: { path: 'docs/adr/0018-event-sourced-payroll-lifecycle-study.md' }
      },
      {
        label: {
          pt: 'E-mail de redefinição de senha: publicado no Redis, mas sem consumidor no repositório',
          en: 'Password-reset e-mail: published to Redis, but no consumer in the repository'
        },
        level: 'documented',
        source: { path: 'docs/BACKLOG.md' }
      },
      {
        label: {
          pt: 'Reorganização do frontend (FE-01 a FE-10), aguardando autorização',
          en: 'Frontend restructuring (FE-01 to FE-10), awaiting authorisation'
        },
        level: 'planned',
        source: { path: 'docs/BACKLOG.md' }
      }
    ]
  },
  future: {
    pt: [
      'Uma única fonte de verdade para o cálculo: a prévia do frontend deve usar a configuração ou um endpoint de simulação do backend.',
      'Testes de caracterização no frontend antes de mover componentes entre features.',
      'Code splitting por rota (hoje o bundle tem cerca de 3 MB).',
      'Limites de taxa no Redis já existente e estratégia de CSRF para o JWT em cookie.'
    ],
    en: [
      'A single source of truth for the calculation: the frontend preview should use the configuration or a backend simulation endpoint.',
      'Characterisation tests in the frontend before moving components between features.',
      'Per-route code splitting (the bundle is about 3 MB today).',
      'Rate limits on the Redis that already runs, and a CSRF strategy for the cookie-based JWT.'
    ]
  }
}
