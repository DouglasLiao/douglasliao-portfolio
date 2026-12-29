import type { EducationEntry, ExperienceEntry } from '@/types'

/**
 * Confirmed employment history only. The Experience section and its navigation link
 * are hidden while this list is empty, so nothing unverified is ever published.
 *
 * Source: the owner's CV (public/cv/douglas-liao-cv-{en,pt}.pdf), updated by the owner on 2026-12-29.
 * Every figure below is copied from it; do not add numbers that are not in the CV.
 */
export const experience: ExperienceEntry[] = [
  {
    organization: 'ZPE Systems',
    role: { pt: 'Engenheiro de Software Full Stack', en: 'Full Stack Software Engineer' },
    start: '2021-10',
    end: '2026-11',
    summary: {
      pt: 'ZPE Cloud: SaaS de gerenciamento de dispositivos de rede, usado por clientes nos EUA e na Europa. Estagiário de 10/2021 a 08/2022.',
      en: 'ZPE Cloud: a SaaS for managing network devices, used by customers in the US and Europe. Intern from 10/2021 to 08/2022.'
    },
    responsibilities: {
      pt: [
        'Liderei a migração de 3 microsserviços Go de NATS JetStream para RabbitMQ após um incidente de falta de memória (OOM) em produção, com feature flag para rollback.',
        'Reduzi em até 96% o payload da API da página de acesso a dispositivos, carregando os dispositivos filhos sob demanda.',
        'Agrupei os e-mails de novos dispositivos em um resumo por cliente a cada 5 minutos (Redis, Celery).',
        'Reescrevi a página de inventário de dispositivos, de 1.345 linhas, em módulos tipados de TypeScript e hooks do React.',
        'Bloqueei backups simultâneos de dispositivos e limitei a 10 por dia por dispositivo.',
        'Configurei deployments no Kubernetes (GKE) com Kustomize para 4 serviços, de dev a produção.',
        'Reconstruí a ferramenta de planejamento de sprint em tempo real do time, de Node.js para FastAPI, com Socket.IO e integração com o Jira.',
        'Entreguei 526 tickets em 13 repositórios, incluindo correções de incidentes de produção, code reviews e cerca de 4.200 linhas de testes de frontend.'
      ],
      en: [
        'Led the migration of 3 Go microservices from NATS JetStream to RabbitMQ after a production out-of-memory incident, with a feature flag for rollback.',
        'Cut the device access page API payload by up to 96% by loading child devices on demand.',
        'Grouped new-device emails into one summary per customer every 5 minutes (Redis, Celery).',
        'Rewrote the 1,345-line device inventory page as typed TypeScript modules and React hooks.',
        'Blocked concurrent device backups and capped them at 10 per day per device.',
        'Configured Kubernetes (GKE) deployments with Kustomize for 4 services, from dev to production.',
        "Rebuilt the team's real-time sprint planning tool from Node.js to FastAPI, with Socket.IO and Jira integration.",
        'Delivered 526 tickets across 13 repositories, including production incident fixes, code reviews and about 4,200 lines of frontend tests.'
      ]
    },
    technologies: [
      'Python',
      'Django',
      'FastAPI',
      'Celery',
      'Go',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'Kubernetes',
      'Kustomize',
      'GCP'
    ]
  }
]

/** Confirmed academic background only. Hidden while empty. The CV gives the end date only. */
export const education: EducationEntry[] = [
  {
    institution: 'Universidade Federal de Santa Catarina (UFSC)',
    degree: {
      pt: 'Bacharelado em Engenharia de Controle e Automação',
      en: 'Bachelor of Science in Control and Automation Engineering'
    },
    end: '2023-08'
  }
]
