import type { Project } from '@/types'
import { bemfarmaSystem } from './systems/bemfarma'

/**
 * Evidence: github.com/DouglasLiao/bemfarma (branch master), read on 2026-12-21.
 * Every status item points at the file that supports it.
 */
export const bemfarma: Project = {
  slug: 'bemfarma',
  name: 'BemFarma',
  repository: { owner: 'DouglasLiao', name: 'bemfarma', branch: 'master' },
  category: {
    pt: 'Engenharia backend · Sistemas distribuídos',
    en: 'Backend engineering · Distributed systems'
  },
  tagline: {
    pt: 'Estudo de e-commerce de farmácia focado em reserva de estoque concorrente, FEFO por lote e mensageria confiável.',
    en: 'Pharmacy e-commerce study focused on concurrent stock reservation, batch-level FEFO and reliable messaging.'
  },
  cardTechnologies: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Celery', 'Kafka', 'Next.js'],
  overview: {
    pt: 'BemFarma é um projeto educacional que modela a plataforma de e-commerce de uma única farmácia brasileira. O foco não é a vitrine, e sim a arquitetura: um monólito modular com contextos delimitados, estoque controlado por lote e validade, e comportamento correto quando operações concorrentes disputam o mesmo recurso. Não é um sistema de farmácia, pagamento ou receituário em produção.',
    en: 'BemFarma is an educational project that models the e-commerce platform of a single Brazilian pharmacy. The focus is not the storefront but the architecture: a modular monolith with bounded contexts, inventory tracked by batch and expiry date, and correct behaviour when concurrent operations compete for the same resource. It is not a production pharmacy, payment or prescription system.'
  },
  problem: {
    pt: 'Em uma farmácia, o estoque não é um número único: cada produto existe em lotes com datas de validade diferentes, e o lote que vence primeiro deve sair primeiro (FEFO). Duas compras simultâneas pela última unidade não podem ambas ter sucesso, uma compra com vários itens não pode reservar só parte deles, e os eventos que avisam outros módulos sobre a reserva não podem se perder entre o commit no banco e a publicação na fila.',
    en: 'In a pharmacy, stock is not a single number: each product exists in batches with different expiry dates, and the batch that expires first must leave first (FEFO). Two simultaneous checkouts for the last unit cannot both succeed, a multi-item checkout cannot reserve only some of its lines, and the events that tell other modules about a reservation must not be lost between the database commit and the message broker.'
  },
  objectives: {
    pt: [
      'Construir um monólito modular com contextos delimitados e CQRS leve.',
      'Aplicar arquitetura hexagonal nas fronteiras de integração (persistência, mensageria, provedores externos).',
      'Modelar estoque por lote e validade e garantir as regras de reserva em transações PostgreSQL.',
      'Provar o comportamento concorrente com testes que usam conexões PostgreSQL independentes.',
      'Estudar sincronização assíncrona confiável com outbox transacional, Kafka e consumidores idempotentes.'
    ],
    en: [
      'Build a modular monolith with bounded contexts and lightweight CQRS.',
      'Apply hexagonal architecture at integration boundaries (persistence, messaging, external providers).',
      'Model inventory by batch and expiry date and enforce reservation rules in PostgreSQL transactions.',
      'Prove concurrent behaviour with tests that use independent PostgreSQL connections.',
      'Study reliable asynchronous synchronisation with a transactional outbox, Kafka and idempotent consumers.'
    ]
  },
  architecture: {
    summary: {
      pt: 'O backend é um monólito modular em FastAPI. Cada contexto (accounts, catalog, inventory, pricing, ordering, payments e outros) é dono dos seus modelos e migrações e expõe apenas contratos públicos; o import-linter impede que um módulo acesse o interior de outro. O PostgreSQL é a fonte de verdade transacional. Kafka transporta eventos já confirmados e nunca decide estoque ou checkout.',
      en: 'The backend is a FastAPI modular monolith. Each context (accounts, catalog, inventory, pricing, ordering, payments and others) owns its models and migrations and exposes only public contracts; import-linter prevents one module from reaching into another. PostgreSQL is the transactional source of truth. Kafka carries events that are already committed and never decides stock or checkout.'
    },
    system: bemfarmaSystem,
    diagrams: [
      {
        title: {
          pt: 'Reserva de estoque e publicação de eventos',
          en: 'Stock reservation and event publication'
        },
        caption: {
          pt: 'A reserva e a linha do outbox são gravadas na mesma transação. O relay publica depois do commit; o consumidor registra cada evento no inbox para processá-lo uma única vez.',
          en: 'The reservation and its outbox row are written in the same transaction. The relay publishes after commit; the consumer records each event in its inbox so it is processed once.'
        },
        steps: [
          {
            label: 'FastAPI',
            detail: {
              pt: 'Rota do contexto inventory chama o comando público',
              en: 'Inventory route calls the public command'
            },
            level: 'implemented'
          },
          {
            label: 'inventory.reserve()',
            detail: {
              pt: 'Trava lotes em ordem determinística e aloca FEFO',
              en: 'Locks batches in deterministic order and allocates FEFO'
            },
            level: 'implemented'
          },
          {
            label: 'PostgreSQL',
            detail: {
              pt: 'Reserva + linha do outbox no mesmo commit',
              en: 'Reservation + outbox row in one commit'
            },
            level: 'implemented'
          },
          {
            label: 'Celery relay',
            detail: {
              pt: 'Publica pelo menos uma vez, com advisory lock',
              en: 'At-least-once publish under an advisory lock'
            },
            level: 'implemented'
          },
          {
            label: 'Kafka',
            detail: { pt: 'Eventos de domínio confirmados', en: 'Committed domain events' },
            level: 'implemented'
          },
          {
            label: 'Consumer inbox',
            detail: { pt: 'Único por (consumer, event_id)', en: 'Unique by (consumer, event_id)' },
            level: 'implemented'
          }
        ]
      }
    ]
  },
  stack: [
    {
      label: { pt: 'Backend', en: 'Backend' },
      items: ['Python', 'FastAPI', 'Pydantic v2', 'SQLAlchemy', 'Alembic']
    },
    { label: { pt: 'Dados', en: 'Data' }, items: ['PostgreSQL', 'pandas (planned imports)'] },
    { label: { pt: 'Assíncrono', en: 'Async' }, items: ['Celery', 'Redis', 'Kafka'] },
    {
      label: { pt: 'Frontend', en: 'Frontend' },
      items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS']
    },
    {
      label: { pt: 'Infraestrutura', en: 'Infrastructure' },
      items: ['Docker Compose', 'Kustomize (study)', 'Makefile']
    }
  ],
  features: [
    {
      label: {
        pt: 'Reserva de estoque FEFO atômica entre vários itens e lotes',
        en: 'Atomic FEFO stock reservation across several lines and batches'
      },
      level: 'implemented',
      source: { path: 'backend/bemfarma/modules/inventory/policies.py' }
    },
    {
      label: {
        pt: 'Ciclo de vida da reserva: liberar, consumir e expirar com o mesmo protocolo de lock',
        en: 'Reservation lifecycle: release, consume and expire under one lock protocol'
      },
      level: 'implemented',
      source: { path: 'backend/bemfarma/modules/inventory/commands.py' }
    },
    {
      label: {
        pt: 'Expiração de reservas por tarefa Celery beat',
        en: 'Reservation expiry by a Celery beat task'
      },
      level: 'implemented',
      source: { path: 'backend/bemfarma/modules/inventory/tasks.py' }
    },
    {
      label: {
        pt: 'Outbox transacional, relay para Kafka e inbox idempotente',
        en: 'Transactional outbox, Kafka relay and idempotent inbox'
      },
      level: 'implemented',
      source: { path: 'backend/bemfarma/platform/messaging' }
    },
    {
      label: { pt: 'Contas com autenticação JWT', en: 'Accounts with JWT authentication' },
      level: 'implemented',
      source: { path: 'backend/bemfarma/modules/accounts' }
    },
    {
      label: { pt: 'Catálogo de produtos', en: 'Product catalog' },
      level: 'implemented',
      source: { path: 'backend/bemfarma/modules/catalog' }
    },
    {
      label: {
        pt: 'Valores monetários em centavos inteiros (Money)',
        en: 'Money values as integer cents'
      },
      level: 'implemented',
      source: { path: 'backend/bemfarma/shared/money.py' }
    }
  ],
  decisions: [
    {
      title: {
        pt: 'Inventory é o único dono das reservas',
        en: 'Inventory is the only owner of reservations'
      },
      context: {
        pt: 'Se o módulo de pedidos e o de estoque pudessem liberar uma reserva, seria possível liberar duas vezes ou vender acima do disponível.',
        en: 'If both ordering and inventory could release a reservation, stock could be released twice or oversold.'
      },
      decision: {
        pt: 'Inventory é dono de lotes, reservas, expiração, consumo e liberação. Ordering coordena apenas por contratos públicos. Redis como estoque autoritativo foi rejeitado.',
        en: 'Inventory owns batches, reservations, expiry, consumption and release. Ordering coordinates only through public contracts. Redis as authoritative stock was rejected.'
      },
      tradeoff: {
        pt: 'Reservas concorrentes podem esperar por locks em vez de falhar rapidamente.',
        en: 'Concurrent reservations may wait for locks instead of failing fast.'
      },
      source: { path: 'docs/adr/0005-inventory-fefo-concurrency.md' }
    },
    {
      title: { pt: 'Locks em ordem determinística', en: 'Locks in deterministic order' },
      context: {
        pt: 'Duas compras que pedem os mesmos produtos em ordem inversa podem travar uma à outra (deadlock).',
        en: 'Two checkouts asking for the same products in opposite order can block each other (deadlock).'
      },
      decision: {
        pt: 'Os lotes elegíveis são travados com SELECT … FOR UPDATE na ordem (sku_id, expires_at, id) antes de calcular a disponibilidade, mantendo um UPDATE condicional como segunda proteção. O banco garante 0 ≤ reservado ≤ em mãos.',
        en: 'Eligible batches are locked with SELECT … FOR UPDATE in (sku_id, expires_at, id) order before availability is computed, keeping a conditional UPDATE as a second guard. The database enforces 0 ≤ reserved ≤ on hand.'
      },
      tradeoff: {
        pt: 'No checkout não se usa skip_locked: a compra espera em vez de pular lotes travados.',
        en: 'Checkout does not use skip_locked: a checkout waits rather than skipping locked batches.'
      },
      source: { path: 'docs/adr/0005-inventory-fefo-concurrency.md' }
    },
    {
      title: {
        pt: 'Outbox transacional em vez de publicar direto',
        en: 'Transactional outbox instead of publishing directly'
      },
      context: {
        pt: 'Publicar no Kafka dentro da requisição pode perder o evento (commit sem publicação) ou publicar algo que sofreu rollback.',
        en: 'Publishing to Kafka inside the request can lose the event (commit without publish) or publish something that was rolled back.'
      },
      decision: {
        pt: 'O evento é gravado no outbox na mesma transação do comando. Um relay Celery publica pelo menos uma vez; o consumidor grava (consumer, event_id) no inbox junto com seus efeitos locais.',
        en: 'The event is written to the outbox in the same transaction as the command. A Celery relay publishes at least once; the consumer writes (consumer, event_id) to its inbox together with its local effects.'
      },
      tradeoff: {
        pt: 'Entrega eventual e duplicatas possíveis, tratadas pela idempotência do consumidor.',
        en: 'Eventual delivery and possible duplicates, absorbed by consumer idempotency.'
      },
      source: { path: 'docs/adr/0004-transactions-outbox-idempotency.md' }
    },
    {
      title: {
        pt: 'Kafka só para sincronizar dados derivados',
        en: 'Kafka only to synchronise derived data'
      },
      context: {
        pt: 'Os contextos precisam sincronizar dados derivados sem consultar as tabelas uns dos outros. Ler o banco de outro módulo cria acoplamento; um banco por contexto traria complexidade operacional e transacional antes de haver deploy independente.',
        en: 'Contexts need to synchronise derived data without querying each other’s tables. Reading another module’s database creates coupling; a database per context would add operational and transactional complexity before any independent deployment is needed.'
      },
      decision: {
        pt: 'Um único PostgreSQL, com cada contexto dono do seu schema. Eventos de domínio versionados saem do outbox para tópicos Kafka (bemfarma.<contexto>.<fato>.v<versão>), com retries limitados e tópicos .dlq. Projeções alimentadas pelo Kafka são eventualmente consistentes e nunca decidem checkout, pagamento ou estoque.',
        en: 'One PostgreSQL database, with each context owning its schema. Versioned domain events leave the outbox for Kafka topics (bemfarma.<context>.<fact>.v<version>), with bounded retries and .dlq topics. Kafka-fed projections are eventually consistent and never decide checkout, payment or inventory.'
      },
      tradeoff: {
        pt: 'Exige relay, contratos versionados, tratamento de dead letters e replay. Hoje as reservas de estoque são o único produtor; ainda não há consumidor de projeção nem métricas de lag.',
        en: 'Requires a relay, versioned contracts, dead-letter handling and replay. Today inventory reservations are the only producer; there is no projection consumer or lag metric yet.'
      },
      source: { path: 'docs/adr/0012-modular-persistence-kafka-events.md' }
    },
    {
      title: {
        pt: 'Migração de Django para FastAPI + SQLAlchemy',
        en: 'Migration from Django to FastAPI + SQLAlchemy'
      },
      context: {
        pt: 'O backend começou como um monólito modular em Django/DRF. A arquitetura (contextos com modelos privados, CQRS leve, Money em centavos, reservas FEFO com locks de linha, outbox e inbox) não dependia do Django.',
        en: 'The backend started as a Django/DRF modular monolith. Its architecture (contexts with private models, lightweight CQRS, Money in cents, FEFO reservations with row locks, outbox and inbox) did not depend on Django.'
      },
      decision: {
        pt: 'Migrar para FastAPI, Pydantic, SQLAlchemy e Alembic preservando a arquitetura, o comportamento e a cobertura de testes, com migrações por contexto.',
        en: 'Move to FastAPI, Pydantic, SQLAlchemy and Alembic while preserving architecture, behaviour and test coverage, with per-context migrations.'
      },
      tradeoff: {
        pt: 'Reescrever o que o Django fornecia: persistência, rotas HTTP, autenticação, rate limiting e configuração.',
        en: 'Rewriting what Django provided: persistence, HTTP routing, authentication, rate limiting and configuration.'
      },
      source: { path: 'docs/adr/0015-fastapi-sqlalchemy-migration.md' }
    }
  ],
  challenges: {
    pt: [
      'Testar concorrência de verdade: os testes abrem conexões PostgreSQL independentes e fazem as operações competirem, em vez de simular locks.',
      'Definir um protocolo de lock único para liberar, consumir e expirar, para que corridas entre essas operações tenham exatamente um vencedor.',
      'Garantir que uma reserva vencida não seja consumida mesmo antes de o worker de expiração rodar.',
      'Manter as fronteiras entre módulos verificáveis por ferramenta (import-linter) à medida que o código cresce.'
    ],
    en: [
      'Testing real concurrency: the tests open independent PostgreSQL connections and make operations compete, instead of mocking locks.',
      'Defining a single lock protocol for release, consume and expire so races between them have exactly one winner.',
      'Making sure an overdue reservation cannot be consumed even before the expiry worker runs.',
      'Keeping module boundaries tool-checked (import-linter) as the code grows.'
    ]
  },
  testing: {
    summary: {
      pt: 'O `make ci` reúne lint, checagem de tipos, contratos de import, atualização do diagrama de arquitetura e testes. A parte mais relevante são os testes de concorrência contra PostgreSQL real.',
      en: '`make ci` runs lint, type checks, import contracts, architecture-graph freshness and tests. The most relevant part is the concurrency suite against a real PostgreSQL.'
    },
    items: [
      {
        label: {
          pt: 'Duas compras pela última unidade resultam em exatamente uma reserva',
          en: 'Two checkouts for the last unit yield exactly one reservation'
        },
        level: 'implemented',
        source: {
          path: 'backend/bemfarma/modules/inventory/tests/test_reservation_concurrency.py'
        }
      },
      {
        label: {
          pt: 'Pedidos em ordem inversa não causam deadlock; falta em um item não deixa alocação parcial',
          en: 'Opposite line order does not deadlock; a shortage in one line leaves no partial allocation'
        },
        level: 'implemented',
        source: {
          path: 'backend/bemfarma/modules/inventory/tests/test_reservation_concurrency.py'
        }
      },
      {
        label: {
          pt: 'Corridas consumir/liberar, liberar/expirar e workers de expiração paralelos',
          en: 'Consume/release, release/expire and parallel expiry-worker races'
        },
        level: 'implemented',
        source: {
          path: 'backend/bemfarma/modules/inventory/tests/test_reservation_lifecycle_concurrency.py'
        }
      },
      {
        label: {
          pt: 'Testes de arquitetura: envelopes HTTP, Money, kernel compartilhado, modelos x migrações',
          en: 'Architecture tests: HTTP envelopes, Money, shared kernel, models vs. migrations'
        },
        level: 'implemented',
        source: { path: 'backend/tests' }
      }
    ]
  },
  status: {
    summary: {
      pt: 'Projeto de estudo em andamento. Contas, catálogo, o ciclo de reservas do estoque e a mensageria estão implementados. Os demais contextos existem como estrutura.',
      en: 'Study project in progress. Accounts, catalog, the inventory reservation lifecycle and messaging are implemented. The remaining contexts exist as scaffolding.'
    },
    items: [
      {
        label: {
          pt: 'Accounts, catalog, inventory (reservas), outbox/inbox',
          en: 'Accounts, catalog, inventory (reservations), outbox/inbox'
        },
        level: 'implemented',
        source: { path: 'README.md' }
      },
      {
        label: {
          pt: 'Entrada e ajuste de estoque, registros de movimentação',
          en: 'Stock entry and adjustment, movement records'
        },
        level: 'documented',
        source: { path: 'docs/adr/0005-inventory-fefo-concurrency.md' }
      },
      {
        label: {
          pt: 'Pedidos, pagamentos (incluindo confirmação tardia de Pix), receitas, entrega, compliance, notificações',
          en: 'Ordering, payments (including late Pix confirmation), prescriptions, fulfillment, compliance, notifications'
        },
        level: 'documented',
        source: { path: 'docs/adr/README.md' }
      },
      {
        label: { pt: 'Importação de CSV com pandas', en: 'CSV import pipeline with pandas' },
        level: 'planned',
        source: { path: 'README.md' }
      },
      {
        label: {
          pt: 'Frontend Next.js: estrutura por features, tokens de design e localização',
          en: 'Next.js frontend: feature structure, design tokens and localisation'
        },
        level: 'implemented',
        source: { path: 'frontend' }
      }
    ]
  },
  future: {
    pt: [
      'Comandos de entrada e ajuste de estoque com registro de movimentações.',
      'Checkout no contexto ordering com chave de idempotência por pedido.',
      'Realocação de reservas na confirmação tardia de Pix (ADR 0007).',
      'Pipeline de importação de CSV que chama os comandos públicos de cada módulo.'
    ],
    en: [
      'Stock entry and adjustment commands with movement records.',
      'Checkout in the ordering context with a per-order idempotency key.',
      'Reservation reallocation on late Pix confirmation (ADR 0007).',
      'CSV import pipeline that calls each module’s public commands.'
    ]
  }
}
