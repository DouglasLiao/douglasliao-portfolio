import type { SystemMap } from '@/types'

/**
 * Sources: docker-compose.yml, src/sentinela/api, src/sentinela/worker/tasks.py (a stub until
 * step 2), src/sentinela/fake_bemfarma/app.py (also posts chaos alerts to the API; noted
 * on the node rather than drawn, to keep the map readable),
 * docs/adr/0001-contrato-de-integracao-com-o-bemfarma.md and docs/roadmap.md.
 */
export const sentinelaSystem: SystemMap = {
  caption: {
    pt: 'Linhas sólidas e caixas com borda contínua existem hoje. As tracejadas e esmaecidas são os passos 2 a 4 do roadmap: investigação, aprovação e execução.',
    en: 'Solid boxes and lines exist today. Faded, dashed ones are steps 2 to 4 of the roadmap: investigation, approval and execution.'
  },
  nodes: [
    {
      id: 'human',
      label: { pt: 'Pessoa que aprova', en: 'Human approver' },
      kind: 'actor',
      detail: { pt: 'Aprova ou rejeita a ação', en: 'Approves or rejects the action' },
      level: 'planned',
      position: { x: 360, y: -200 }
    },
    {
      id: 'alertmanager',
      label: 'Alertmanager',
      kind: 'external',
      detail: { pt: 'Webhook de alertas', en: 'Alert webhook' },
      position: { x: 0, y: 0 }
    },
    {
      id: 'api',
      label: 'Sentinela API',
      kind: 'service',
      detail: {
        pt: 'Flask: idempotência, deduplicação, RFC 9457',
        en: 'Flask: idempotency, dedup, RFC 9457'
      },
      level: 'implemented',
      position: { x: 360, y: 0 }
    },
    {
      id: 'store',
      label: { pt: 'Investigações', en: 'Investigations' },
      kind: 'datastore',
      detail: { pt: 'Em memória; PostgreSQL no passo 2', en: 'In memory; PostgreSQL in step 2' },
      level: 'implemented',
      position: { x: 720, y: 0 }
    },
    {
      id: 'executor',
      label: { pt: 'Worker de execução', en: 'Execution worker' },
      kind: 'worker',
      detail: { pt: 'Único com o token de ação', en: 'Sole holder of the action token' },
      level: 'planned',
      position: { x: 0, y: 200 }
    },
    {
      id: 'redis',
      label: 'Redis',
      kind: 'broker',
      detail: { pt: 'Fila Celery investigations', en: 'Celery investigations queue' },
      level: 'implemented',
      position: { x: 360, y: 200 }
    },
    {
      id: 'worker',
      label: { pt: 'Worker de investigação', en: 'Investigation worker' },
      kind: 'worker',
      detail: {
        pt: 'Recebe a tarefa; lógica no passo 2',
        en: 'Receives the task; logic in step 2'
      },
      level: 'implemented',
      position: { x: 720, y: 200 }
    },
    {
      id: 'ops',
      label: 'BemFarma Ops API',
      kind: 'external',
      detail: {
        pt: 'Hoje, o BemFarma falso; também envia alertas de caos',
        en: 'The fake BemFarma today; also sends chaos alerts'
      },
      level: 'implemented',
      position: { x: 0, y: 400 }
    },
    {
      id: 'agent',
      label: { pt: 'Agente de diagnóstico', en: 'Diagnosis agent' },
      kind: 'service',
      detail: {
        pt: 'Ferramentas somente leitura, evals',
        en: 'Read-only tools, evals'
      },
      level: 'planned',
      position: { x: 720, y: 400 }
    }
  ],
  edges: [
    {
      id: 'alertmanager-api',
      source: 'alertmanager',
      target: 'api',
      label: { pt: 'POST /api/v1/alerts', en: 'POST /api/v1/alerts' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'api-store',
      source: 'api',
      target: 'store',
      label: { pt: 'Investigação + eventos', en: 'Investigation + events' },
      mode: 'sync',
      level: 'implemented'
    },
    {
      id: 'api-redis',
      source: 'api',
      target: 'redis',
      label: { pt: 'Enfileira run_investigation', en: 'Enqueues run_investigation' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'redis-worker',
      source: 'redis',
      target: 'worker',
      label: { pt: 'Entrega a tarefa', en: 'Delivers the task' },
      mode: 'async',
      level: 'implemented'
    },
    {
      id: 'worker-agent',
      source: 'worker',
      target: 'agent',
      label: { pt: 'Diagnostica', en: 'Diagnoses' },
      mode: 'sync',
      level: 'planned'
    },
    {
      id: 'agent-ops',
      source: 'agent',
      target: 'ops',
      label: { pt: 'GET /ops/v1/* · token de leitura', en: 'GET /ops/v1/* · read token' },
      mode: 'sync',
      level: 'planned'
    },
    {
      id: 'human-api',
      source: 'human',
      target: 'api',
      label: { pt: 'Aprovar / rejeitar', en: 'Approve / reject' },
      mode: 'sync',
      level: 'planned'
    },
    {
      id: 'redis-executor',
      source: 'redis',
      target: 'executor',
      label: { pt: 'Ação aprovada', en: 'Approved action' },
      mode: 'async',
      level: 'planned'
    },
    {
      id: 'executor-ops',
      source: 'executor',
      target: 'ops',
      label: {
        pt: 'POST /ops/v1/actions · token de ação',
        en: 'POST /ops/v1/actions · action token'
      },
      mode: 'sync',
      level: 'planned'
    }
  ]
}
