import type { SystemMap } from '@/types'

/**
 * Sources: compose.yaml (services), backend/config/celery.py (Redis broker, beat schedule),
 * backend/bemfarma/platform/messaging (outbox, relay, Kafka consumer, inbox),
 * frontend/src/features/architecture/api (the only frontend calls to the API today).
 */
export const bemfarmaSystem: SystemMap = {
  caption: {
    pt: 'Serviços do Docker Compose e como conversam. A API e os workers compartilham o PostgreSQL, fonte de verdade; Kafka só recebe eventos já confirmados.',
    en: 'Docker Compose services and how they talk. The API and the workers share PostgreSQL, the source of truth; Kafka only receives events that are already committed.'
  },
  nodes: [
    {
      id: 'browser',
      label: { pt: 'Navegador', en: 'Browser' },
      kind: 'actor',
      detail: { pt: 'Equipe e clientes', en: 'Staff and customers' },
      position: { x: 0, y: 0 }
    },
    {
      id: 'frontend',
      label: 'Next.js',
      kind: 'frontend',
      detail: {
        pt: 'Tokens de design, localização, explorador de arquitetura',
        en: 'Design tokens, localisation, architecture explorer'
      },
      level: 'implemented',
      position: { x: 360, y: 0 }
    },
    {
      id: 'api',
      label: 'FastAPI',
      kind: 'service',
      detail: {
        pt: 'Monólito modular: accounts, catalog, inventory…',
        en: 'Modular monolith: accounts, catalog, inventory…'
      },
      level: 'implemented',
      position: { x: 720, y: 0 }
    },
    {
      id: 'postgres',
      label: 'PostgreSQL',
      kind: 'datastore',
      detail: {
        pt: 'Schema por contexto, tabelas de outbox e inbox',
        en: 'Schema per context, outbox and inbox tables'
      },
      level: 'implemented',
      position: { x: 720, y: 200 }
    },
    {
      id: 'consumer',
      label: { pt: 'Consumidor idempotente', en: 'Idempotent consumer' },
      kind: 'worker',
      detail: {
        pt: 'Código e testes prontos; ainda sem processo no Compose',
        en: 'Code and tests exist; no process in Compose yet'
      },
      level: 'implemented',
      position: { x: 1080, y: 200 }
    },
    {
      id: 'beat',
      label: 'Celery beat',
      kind: 'worker',
      detail: {
        pt: 'Agenda o relay e a expiração de reservas',
        en: 'Schedules the relay and reservation expiry'
      },
      level: 'implemented',
      position: { x: 0, y: 400 }
    },
    {
      id: 'redis',
      label: 'Redis',
      kind: 'broker',
      detail: { pt: 'Broker do Celery', en: 'Celery broker' },
      level: 'implemented',
      position: { x: 360, y: 400 }
    },
    {
      id: 'worker',
      label: 'Celery worker',
      kind: 'worker',
      detail: {
        pt: 'Relay do outbox, expiração de reservas',
        en: 'Outbox relay, reservation expiry'
      },
      level: 'implemented',
      position: { x: 720, y: 400 }
    },
    {
      id: 'kafka',
      label: 'Kafka',
      kind: 'broker',
      detail: { pt: 'Eventos de domínio confirmados', en: 'Committed domain events' },
      level: 'implemented',
      position: { x: 1080, y: 400 }
    }
  ],
  edges: [
    {
      id: 'browser-frontend',
      source: 'browser',
      target: 'frontend',
      label: { pt: 'HTTPS', en: 'HTTPS' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'frontend-api',
      source: 'frontend',
      target: 'api',
      label: {
        pt: 'REST: login, grafo',
        en: 'REST: sign-in, graph'
      },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'api-postgres',
      source: 'api',
      target: 'postgres',
      label: {
        pt: 'FOR UPDATE + linha do outbox',
        en: 'FOR UPDATE + outbox row'
      },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'beat-redis',
      source: 'beat',
      target: 'redis',
      label: { pt: 'Agenda tarefas', en: 'Schedules tasks' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'redis-worker',
      source: 'redis',
      target: 'worker',
      label: { pt: 'Entrega tarefas', en: 'Delivers tasks' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'worker-postgres',
      source: 'worker',
      target: 'postgres',
      label: {
        pt: 'Lê o outbox, expira reservas',
        en: 'Claims outbox rows, expires reservations'
      },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'worker-kafka',
      source: 'worker',
      target: 'kafka',
      label: { pt: 'Pelo menos uma vez', en: 'At least once' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'kafka-consumer',
      source: 'kafka',
      target: 'consumer',
      label: { pt: 'Consome, depois confirma', en: 'Consumes, then commits' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'consumer-postgres',
      source: 'consumer',
      target: 'postgres',
      label: { pt: 'Inbox + efeitos, 1 tx', en: 'Inbox + effects, 1 tx' },
      mode: 'sync',
      level: 'implemented'
    }
  ]
}
