import type { SystemMap } from '@/types'

/**
 * Sources: docker-compose.yml (services, lifecycle profile), payroll-nginx/nginx.conf (routes),
 * core/settings/base.py (EMAIL_HOST), utils/redis_publisher.py and docs/BACKLOG.md §4 C4.
 */
export const quittoSystem: SystemMap = {
  caption: {
    pt: 'Serviços do Docker Compose. O Nginx dá uma única origem ao navegador, para que os cookies de autenticação (SameSite=Lax) funcionem entre o app e a API.',
    en: 'Docker Compose services. Nginx gives the browser a single origin so the authentication cookies (SameSite=Lax) work across the app and the API.'
  },
  nodes: [
    {
      id: 'browser',
      label: { pt: 'Navegador', en: 'Browser' },
      kind: 'actor',
      detail: { pt: 'Super Admin e Company Admin', en: 'Super Admin and Company Admin' },
      position: { x: 0, y: 200 }
    },
    {
      id: 'nginx',
      label: 'Nginx',
      kind: 'gateway',
      detail: { pt: 'Gateway de mesma origem', en: 'Same-origin gateway' },
      level: 'implemented',
      position: { x: 360, y: 200 }
    },
    {
      id: 'landing',
      label: 'Landing page',
      kind: 'frontend',
      detail: { pt: 'Página pública', en: 'Public page' },
      level: 'implemented',
      position: { x: 720, y: 0 }
    },
    {
      id: 'frontend',
      label: 'React SPA',
      kind: 'frontend',
      detail: { pt: 'Vite, MUI, TanStack Query', en: 'Vite, MUI, TanStack Query' },
      level: 'implemented',
      position: { x: 720, y: 200 }
    },
    {
      id: 'api',
      label: 'Django + DRF',
      kind: 'service',
      detail: {
        pt: 'users, site_manage, payroll_lifecycle',
        en: 'users, site_manage, payroll_lifecycle'
      },
      level: 'implemented',
      position: { x: 720, y: 400 }
    },
    {
      id: 'smtp',
      label: 'SMTP',
      kind: 'external',
      detail: { pt: 'MailHog em desenvolvimento', en: 'MailHog in development' },
      level: 'implemented',
      position: { x: 1080, y: 200 }
    },
    {
      id: 'postgres',
      label: 'PostgreSQL 15',
      kind: 'datastore',
      detail: {
        pt: 'Folhas por tenant, event store e outbox',
        en: 'Per-tenant payrolls, event store and outbox'
      },
      level: 'implemented',
      position: { x: 1080, y: 400 }
    },
    {
      id: 'projector',
      label: { pt: 'Projetor do ciclo de vida', en: 'Lifecycle projector' },
      kind: 'worker',
      detail: {
        pt: 'Lê o outbox com SKIP LOCKED; opcional',
        en: 'Claims the outbox with SKIP LOCKED; opt-in'
      },
      level: 'implemented',
      position: { x: 1440, y: 400 }
    },
    {
      id: 'redis',
      label: 'Redis 7',
      kind: 'broker',
      detail: { pt: 'Pub/sub: canal payroll.events', en: 'Pub/sub: payroll.events channel' },
      level: 'implemented',
      position: { x: 720, y: 600 }
    },
    {
      id: 'mailer',
      label: { pt: 'Worker de e-mail', en: 'E-mail worker' },
      kind: 'worker',
      detail: {
        pt: 'Redefinição de senha: não existe no repositório',
        en: 'Password reset: not in the repository'
      },
      level: 'documented',
      position: { x: 1080, y: 600 }
    }
  ],
  edges: [
    {
      id: 'browser-nginx',
      source: 'browser',
      target: 'nginx',
      label: { pt: 'HTTPS, cookie JWT', en: 'HTTPS, JWT cookie' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'nginx-landing',
      source: 'nginx',
      target: 'landing',
      label: { pt: '= /', en: '= /' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'nginx-frontend',
      source: 'nginx',
      target: 'frontend',
      label: { pt: '/ (app)', en: '/ (app)' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'nginx-api',
      source: 'nginx',
      target: 'api',
      label: { pt: '/api/, /auth/', en: '/api/, /auth/' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'api-smtp',
      source: 'api',
      target: 'smtp',
      label: { pt: 'Relatório por e-mail', en: 'Report e-mail' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'api-postgres',
      source: 'api',
      target: 'postgres',
      label: {
        pt: 'ORM por empresa',
        en: 'Tenant-scoped ORM'
      },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'projector-postgres',
      source: 'projector',
      target: 'postgres',
      label: {
        pt: 'Outbox → linha do tempo',
        en: 'Outbox → timeline'
      },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'api-redis',
      source: 'api',
      target: 'redis',
      label: { pt: 'Publica password_reset_requested', en: 'Publishes password_reset_requested' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'redis-mailer',
      source: 'redis',
      target: 'mailer',
      label: { pt: 'Sem assinante: perdida', en: 'No subscriber: dropped' },
      mode: 'async',
      level: 'documented'
    }
  ]
}
