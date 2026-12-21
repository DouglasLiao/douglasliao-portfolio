import type { SkillGroup } from '@/types'

/** Technologies evidenced by the projects on this site. No proficiency levels on purpose. */
export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: { pt: 'Linguagens', en: 'Languages' },
    items: ['Python', 'TypeScript', 'SQL']
  },
  {
    id: 'backend',
    label: { pt: 'Backend', en: 'Backend' },
    items: [
      'FastAPI',
      'Django',
      'Django REST Framework',
      'Flask',
      'Pydantic',
      'SQLAlchemy',
      'Alembic'
    ]
  },
  {
    id: 'frontend',
    label: { pt: 'Frontend', en: 'Frontend' },
    items: ['React', 'Next.js', 'Vite', 'TanStack Query', 'Material UI', 'Tailwind CSS']
  },
  {
    id: 'data-messaging',
    label: { pt: 'Dados e mensageria', en: 'Data and messaging' },
    items: ['PostgreSQL', 'Redis', 'Celery', 'Kafka']
  },
  {
    id: 'testing',
    label: { pt: 'Testes e qualidade', en: 'Testing and quality' },
    items: ['pytest', 'Vitest', 'Cypress', 'Playwright', 'Ruff', 'mypy']
  },
  {
    id: 'infrastructure',
    label: { pt: 'Infraestrutura', en: 'Infrastructure' },
    items: ['Docker Compose', 'Nginx', 'Kustomize', 'GitHub Actions']
  },
  {
    id: 'architecture',
    label: { pt: 'Arquitetura', en: 'Architecture' },
    items: [
      'Modular monolith',
      'Hexagonal architecture',
      'CQRS',
      'Event Sourcing',
      'Transactional outbox',
      'OpenAPI contracts',
      'ADRs'
    ]
  }
]
