import type { Project } from '@/types'
import { sentinelaSystem } from './systems/sentinela'

/**
 * Evidence: github.com/DouglasLiao/sentinela (branch main), read on 2026-12-21.
 * The repository is at step 1 of 4 of docs/roadmap.md: the agent itself is not built yet.
 */
export const sentinela: Project = {
  slug: 'sentinela',
  name: 'Sentinela',
  repository: { owner: 'DouglasLiao', name: 'sentinela', branch: 'main' },
  category: {
    pt: 'Automação · Observabilidade · Sistemas distribuídos',
    en: 'Automation · Observability · Distributed systems'
  },
  tagline: {
    pt: 'Agente de triagem de incidentes em construção: vai investigar alertas com ferramentas somente leitura e só executar ações após aprovação humana.',
    en: 'Incident triage agent under construction: it will investigate alerts with read-only tools and only run actions after human approval.'
  },
  progress: {
    pt: 'Passo 1 de 4 concluído: recebimento e deduplicação de alertas, máquina de estados e contrato com o BemFarma. O agente, a aprovação humana e a execução de ações ainda não existem.',
    en: 'Step 1 of 4 done: alert intake and deduplication, the state machine and the BemFarma contract. The agent, human approval and action execution do not exist yet.'
  },
  cardTechnologies: ['Python 3.12', 'Flask', 'Pydantic', 'Celery', 'Redis', 'OpenAPI'],
  overview: {
    pt: 'Sentinela é um agente de triagem de incidentes em construção. O objetivo: receber um alerta de produção, investigar o sistema monitorado com ferramentas somente leitura e devolver um diagnóstico com evidências e uma ação sugerida, que só roda depois que uma pessoa a aprova. Hoje, no passo 1 de 4 do roadmap, existem o recebimento de alertas, a máquina de estados da investigação e o contrato de integração; o agente em si ainda não foi construído. O sistema monitorado é o BemFarma; enquanto a API de operações do BemFarma não existe, o Sentinela traz um BemFarma falso que implementa o mesmo contrato.',
    en: 'Sentinela is an incident triage agent under construction. The goal: receive a production alert, investigate the monitored system with read-only tools and return a diagnosis with evidence and a suggested action, which only runs after a person approves it. Today, at step 1 of 4 of the roadmap, alert intake, the investigation state machine and the integration contract exist; the agent itself is not built yet. The monitored system is BemFarma; until BemFarma’s operations API exists, Sentinela ships a fake BemFarma that implements the same contract.'
  },
  problem: {
    pt: 'Um agente que diagnostica incidentes precisa ler logs, filas, deploys e consultas lentas, mas não pode ganhar, por consequência, a capacidade de alterar o sistema. Alertas chegam repetidos e por mais de uma origem, a integração com o sistema monitorado precisa de um contrato estável antes de ele estar pronto, e todo dado vindo do sistema monitorado deve ser tratado como dado não confiável, nunca como instrução.',
    en: 'An agent that diagnoses incidents needs to read logs, queues, deploys and slow queries, but it must not gain, as a side effect, the ability to change the system. Alerts arrive repeatedly and from more than one source, the integration with the monitored system needs a stable contract before that system is ready, and everything coming from the monitored system must be treated as untrusted data, never as instructions.'
  },
  objectives: {
    pt: [
      'Receber alertas genéricos e do Alertmanager com idempotência e deduplicação.',
      'Modelar a investigação como máquina de estados com transições inválidas rejeitadas.',
      'Definir em código o contrato de integração com o BemFarma e gerar o OpenAPI a partir dele.',
      'Separar credenciais de leitura e de execução, e exigir aprovação humana registrada para qualquer ação.',
      'Simular falhas reais para desenvolver e avaliar o diagnóstico.'
    ],
    en: [
      'Receive generic and Alertmanager alerts with idempotency and deduplication.',
      'Model the investigation as a state machine that rejects invalid transitions.',
      'Define the BemFarma integration contract in code and generate the OpenAPI from it.',
      'Separate read and execution credentials, and require a recorded human approval for any action.',
      'Simulate realistic failures to develop and evaluate the diagnosis.'
    ]
  },
  architecture: {
    summary: {
      pt: 'Camadas domain (máquina de estados, eventos, alertas, sem imports de framework), application (casos de uso e portas), integrations (contrato e cliente HTTP do BemFarma), infrastructure (repositórios e fila), api (Flask + flask-smorest, erros RFC 9457) e worker (Celery). Os repositórios ainda são em memória; SQLAlchemy entra no passo 2.',
      en: 'Layers: domain (state machine, events, alerts, no framework imports), application (use cases and ports), integrations (BemFarma contract and HTTP client), infrastructure (repositories and queue), api (Flask + flask-smorest, RFC 9457 errors) and worker (Celery). Repositories are still in memory; SQLAlchemy arrives in step 2.'
    },
    system: sentinelaSystem,
    diagrams: [
      {
        title: { pt: 'Fluxo de um alerta', en: 'Flow of an alert' },
        caption: {
          pt: 'O recebimento, a fila e o contrato existem hoje. A investigação pelo agente e a execução aprovada pertencem aos passos 3 e 4 do roadmap.',
          en: 'Intake, queueing and the contract exist today. The agent’s investigation and approved execution belong to steps 3 and 4 of the roadmap.'
        },
        steps: [
          {
            label: 'Alertmanager',
            detail: {
              pt: 'POST /api/v1/alerts com bearer token',
              en: 'POST /api/v1/alerts with a bearer token'
            },
            level: 'implemented'
          },
          {
            label: 'Sentinela API',
            detail: {
              pt: 'Idempotency-Key + deduplicação por fingerprint (10 min) · 202',
              en: 'Idempotency-Key + fingerprint dedup (10 min) · 202'
            },
            level: 'implemented'
          },
          {
            label: 'Celery / Redis',
            detail: { pt: 'Investigação enfileirada', en: 'Investigation queued' },
            level: 'implemented'
          },
          {
            label: 'Worker',
            detail: {
              pt: 'Lê GET /ops/v1/* com token de leitura',
              en: 'Reads GET /ops/v1/* with the read token'
            },
            level: 'planned'
          },
          {
            label: { pt: 'Aprovação humana', en: 'Human approval' },
            detail: { pt: 'Diagnóstico + ação sugerida', en: 'Diagnosis + suggested action' },
            level: 'planned'
          },
          {
            label: 'POST /ops/v1/actions',
            detail: {
              pt: 'Token de ação, só no worker de execução',
              en: 'Action token, only in the execution worker'
            },
            level: 'planned'
          }
        ]
      }
    ]
  },
  stack: [
    {
      label: { pt: 'API', en: 'API' },
      items: ['Python 3.12+', 'Flask', 'flask-smorest', 'Pydantic', 'Gunicorn']
    },
    { label: { pt: 'Assíncrono', en: 'Async' }, items: ['Celery', 'Redis'] },
    { label: { pt: 'Integração', en: 'Integration' }, items: ['HTTPX', 'OpenAPI 3.1', 'RFC 9457'] },
    { label: { pt: 'Qualidade', en: 'Quality' }, items: ['pytest', 'Ruff', 'mypy', 'structlog'] },
    {
      label: { pt: 'Infraestrutura', en: 'Infrastructure' },
      items: ['Docker Compose', 'uv', 'PostgreSQL (step 2)']
    }
  ],
  features: [
    {
      label: {
        pt: 'Recebimento de alertas genéricos e do Alertmanager, com idempotência e deduplicação por fingerprint',
        en: 'Generic and Alertmanager alert intake with idempotency and fingerprint deduplication'
      },
      level: 'implemented',
      source: { path: 'src/sentinela/application' }
    },
    {
      label: {
        pt: 'Máquina de estados: queued, running, awaiting_approval, executing_action, resolved, failed',
        en: 'State machine: queued, running, awaiting_approval, executing_action, resolved, failed'
      },
      level: 'implemented',
      source: { path: 'src/sentinela/domain/models.py' }
    },
    {
      label: {
        pt: 'Consulta de investigações e de seus eventos ordenados',
        en: 'Querying investigations and their ordered events'
      },
      level: 'implemented',
      source: { path: 'src/sentinela/api' }
    },
    {
      label: {
        pt: 'Contrato da Ops API do BemFarma em Pydantic, cliente HTTP e OpenAPI gerado',
        en: 'BemFarma Ops API contract in Pydantic, HTTP client and generated OpenAPI'
      },
      level: 'implemented',
      source: { path: 'src/sentinela/integrations/bemfarma' }
    },
    {
      label: {
        pt: 'BemFarma falso com três cenários de caos: consumidor parado, índice removido, configuração quebrada',
        en: 'Fake BemFarma with three chaos scenarios: stopped consumer, dropped index, broken configuration'
      },
      level: 'implemented',
      source: { path: 'src/sentinela/fake_bemfarma/app.py' }
    },
    {
      label: { pt: 'Diagnóstico por agente de IA com evals', en: 'AI agent diagnosis with evals' },
      level: 'planned',
      source: { path: 'docs/roadmap.md' }
    }
  ],
  decisions: [
    {
      title: {
        pt: 'Credenciais de leitura e de execução separadas',
        en: 'Separate read and execution credentials'
      },
      context: {
        pt: 'Se o processo que investiga tiver a mesma credencial que executa ações, qualquer falha no diagnóstico vira uma ação não autorizada.',
        en: 'If the process that investigates holds the same credential that runs actions, any diagnostic failure becomes an unauthorised action.'
      },
      decision: {
        pt: 'Leitura e ação usam tokens diferentes. O BemFarma recusa ação com token de leitura (403). O token de ação é carregado apenas no worker de execução, e approval_id funciona como chave de idempotência.',
        en: 'Read and action use different tokens. BemFarma refuses an action made with the read token (403). The action token is loaded only in the execution worker, and approval_id acts as the idempotency key.'
      },
      tradeoff: {
        pt: 'Dois segredos para gerenciar e um worker a mais.',
        en: 'Two secrets to manage and one more worker.'
      },
      source: { path: 'docs/adr/0001-contrato-de-integracao-com-o-bemfarma.md' }
    },
    {
      title: {
        pt: 'Contrato em código, com um sistema falso',
        en: 'Contract in code, with a fake system'
      },
      context: {
        pt: 'O BemFarma ainda não expõe dados de operação. Esperar por ele travaria o Sentinela; cada lado inventar seu formato quebraria a integração no fim.',
        en: 'BemFarma does not yet expose operational data. Waiting for it would block Sentinela; each side inventing its own format would break the integration at the end.'
      },
      decision: {
        pt: 'O contrato é escrito em Pydantic e o OpenAPI é gerado a partir dele; um teste falha se o arquivo versionado divergir. Um BemFarma falso implementa o contrato e serve como referência.',
        en: 'The contract is written in Pydantic and the OpenAPI is generated from it; a test fails if the committed file drifts. A fake BemFarma implements the contract and serves as the reference.'
      },
      tradeoff: {
        pt: 'Manter o falso coerente com o contrato, o que os testes de contrato cobrem. Mudanças incompatíveis exigem /ops/v2.',
        en: 'Keeping the fake consistent with the contract, which the contract tests cover. Breaking changes require /ops/v2.'
      },
      source: { path: 'docs/adr/0001-contrato-de-integracao-com-o-bemfarma.md' }
    },
    {
      title: {
        pt: 'O modelo sugere; só o código executa',
        en: 'The model suggests; only code executes'
      },
      context: {
        pt: 'Logs e payloads do sistema monitorado podem conter texto que parece instrução.',
        en: 'Logs and payloads from the monitored system may contain text that looks like instructions.'
      },
      decision: {
        pt: 'Tudo que vem do BemFarma é dado não confiável. Ações pertencem a um catálogo fechado e só rodam com aprovação humana registrada.',
        en: 'Everything from BemFarma is untrusted data. Actions belong to a closed catalogue and only run with a recorded human approval.'
      },
      tradeoff: {
        pt: 'Correções simples também esperam por uma pessoa.',
        en: 'Simple fixes also wait for a person.'
      },
      source: { path: 'README.md' }
    }
  ],
  challenges: {
    pt: [
      'Avançar em paralelo a um sistema que ainda não está pronto, sem divergir dele.',
      'Deduplicar alertas repetidos sem descartar incidentes novos com o mesmo sintoma.',
      'Tornar impossível, e não apenas improvável, executar uma ação sem aprovação; o passo 4 prevê um teste que prove isso.'
    ],
    en: [
      'Moving forward alongside a system that is not ready yet, without drifting from it.',
      'Deduplicating repeated alerts without dropping new incidents with the same symptom.',
      'Making it impossible, not just unlikely, to run an action without approval; step 4 plans a test that proves it.'
    ]
  },
  testing: {
    summary: {
      pt: 'O `make check` roda Ruff, mypy e pytest, incluindo os testes de contrato. O CI também constrói a imagem Docker.',
      en: '`make check` runs Ruff, mypy and pytest, including the contract tests. CI also builds the Docker image.'
    },
    items: [
      {
        label: {
          pt: 'Um teste para cada transição inválida da investigação',
          en: 'One test for each invalid investigation transition'
        },
        level: 'implemented',
        source: { path: 'tests/unit/test_domain.py' }
      },
      {
        label: { pt: 'Testes de API do recebimento de alertas', en: 'API tests for alert intake' },
        level: 'implemented',
        source: { path: 'tests/api/test_alerts_api.py' }
      },
      {
        label: {
          pt: 'Testes de contrato contra o BemFarma falso e, opcionalmente, contra o real',
          en: 'Contract tests against the fake BemFarma and, optionally, the real one'
        },
        level: 'implemented',
        source: { path: 'tests/contract' }
      },
      {
        label: {
          pt: 'Evals no CI com acerto, custo e latência nos três cenários',
          en: 'CI evals with accuracy, cost and latency across the three scenarios'
        },
        level: 'planned',
        source: { path: 'docs/roadmap.md' }
      }
    ]
  },
  status: {
    summary: {
      pt: 'Passo 1 de 4 concluído: base, recebimento de alertas e contrato de integração. O fluxo de investigação inteligente ainda não existe.',
      en: 'Step 1 of 4 is complete: foundation, alert intake and the integration contract. The intelligent investigation workflow does not exist yet.'
    },
    items: [
      {
        label: { pt: 'Passo 1: base e contrato', en: 'Step 1: foundation and contract' },
        level: 'implemented',
        source: { path: 'docs/roadmap.md' }
      },
      {
        label: {
          pt: 'Passo 2: fluxo ponta a ponta sem IA (SQLAlchemy, SSE, interface mínima)',
          en: 'Step 2: end-to-end flow without AI (SQLAlchemy, SSE, minimal UI)'
        },
        level: 'planned',
        source: { path: 'docs/roadmap.md' }
      },
      {
        label: {
          pt: 'Passo 3: agente que diagnostica, com evals',
          en: 'Step 3: diagnosing agent, with evals'
        },
        level: 'planned',
        source: { path: 'docs/roadmap.md' }
      },
      {
        label: { pt: 'Passo 4: segurança, RAG e cloud', en: 'Step 4: security, RAG and cloud' },
        level: 'planned',
        source: { path: 'docs/roadmap.md' }
      }
    ]
  },
  future: {
    pt: [
      'Persistência com SQLAlchemy 2 e Alembic, com eventos únicos por (investigation_id, seq).',
      'Stream SSE com Last-Event-ID e uma interface mínima com a linha do tempo.',
      'Agente de diagnóstico avaliado nos três cenários de caos.',
      'Endpoints de aprovação e rejeição, e um teste que prove que nada executa sem aprovação.'
    ],
    en: [
      'Persistence with SQLAlchemy 2 and Alembic, with events unique by (investigation_id, seq).',
      'An SSE stream with Last-Event-ID and a minimal UI with the timeline.',
      'A diagnosis agent evaluated on the three chaos scenarios.',
      'Approve and reject endpoints, and a test that proves nothing runs without approval.'
    ]
  }
}
