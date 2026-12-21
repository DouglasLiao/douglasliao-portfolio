import type { EducationEntry, ExperienceEntry } from '@/types'

/**
 * Confirmed employment history only. The Experience section and its navigation link
 * are hidden while this list is empty, so nothing unverified is ever published.
 *
 * Source: the owner's CV (public/cv/douglas-liao-cv-{en,pt}.pdf), provided on 2026-12-21.
 * Every figure below is copied from it; do not add numbers that are not in the CV.
 */
export const experience: ExperienceEntry[] = [
  {
    organization: 'ZPE Systems',
    role: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    start: '2021-10',
    end: '2026-11',
    summary: {
      pt: 'ZPE Cloud: plataforma SaaS de gerenciamento de dispositivos de rede, em produção para clientes nos EUA e na Europa.',
      en: 'ZPE Cloud: a SaaS platform for managing network devices, in production for customers in the US and Europe.'
    },
    responsibilities: {
      pt: [
        'Entreguei 526 tickets e 1.536 commits em 13 repositórios, no frontend React/TypeScript, no backend Django/Celery e em microsserviços Go.',
        'Liderei a parte do dispatcher-broker na migração do pipeline de notificações de NATS JetStream para RabbitMQ em três microsserviços Go (filas quorum, ack manual, reconexão automática e troca por feature flag), para que nenhum alerta se perca quando um serviço reinicia.',
        'Criei a agregação de e-mails de alerta com buffer no Redis e uma única tarefa do Celery por buffer, enviando um resumo em vez de dezenas de e-mails; rollout por feature flag de dev até produção nos EUA e na Europa.',
        'Escrevi cerca de 7.900 linhas de testes com Vitest e Testing Library e resolvi incidentes de produção de ponta a ponta: análise de logs, reprodução, correção da causa raiz e testes de regressão.'
      ],
      en: [
        'Delivered 526 tickets and 1,536 commits across 13 repositories, spanning the React/TypeScript frontend, the Django/Celery backend and Go microservices.',
        'Led the dispatcher-broker side of migrating the notification pipeline from NATS JetStream to RabbitMQ across three Go microservices (quorum queues, manual acks, automatic reconnection, flag-based rollout), so alerts survive service restarts.',
        'Built alert email aggregation with a Redis buffer and a single Celery flush per buffer, sending one summary email instead of dozens; rolled out behind a feature flag from dev to US and EU production.',
        'Wrote about 7,900 lines of Vitest and Testing Library tests and owned production incidents end to end: log analysis, reproduction, root-cause fix and regression tests.'
      ]
    },
    technologies: [
      'Python',
      'Django',
      'Celery',
      'Go',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Redis',
      'RabbitMQ',
      'Elasticsearch',
      'Kubernetes',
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
