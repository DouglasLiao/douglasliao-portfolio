export const ptBR = {
  meta: {
    htmlLang: 'pt-BR',
    ogLocale: 'pt_BR',
    siteTitle: 'Douglas Liao · Engenheiro de Software',
    homeDescription:
      'Portfólio de Douglas Liao, engenheiro de software backend e full stack. Estudos de caso técnicos sobre consistência transacional, regras de negócio e automação operacional.',
    projectsTitle: 'Projetos',
    projectsDescription:
      'Três projetos independentes de engenharia de software: BemFarma, Quitto e Sentinela.',
    notFoundTitle: 'Página não encontrada'
  },
  a11y: {
    skipToContent: 'Pular para o conteúdo',
    mainNav: 'Navegação principal',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    toDark: 'Ativar tema escuro',
    toLight: 'Ativar tema claro',
    language: 'Idioma',
    switchTo: 'Ver em inglês',
    externalLink: '(abre em nova aba)',
    photoAlt: 'Retrato de Douglas Liao',
    breadcrumb: 'Trilha de navegação'
  },
  nav: {
    about: 'Sobre',
    projects: 'Projetos',
    experience: 'Experiência',
    skills: 'Tecnologias',
    contact: 'Contato',
    home: 'Início'
  },
  hero: {
    role: 'Engenheiro de Software',
    specialization: 'Backend e Full Stack',
    summary:
      'Desenvolvo sistemas backend e full stack com Python e TypeScript. Meus projetos recentes estudam consistência transacional, modelagem de regras de negócio e automação operacional, com decisões de arquitetura documentadas e testadas.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    resume: 'Currículo',
    seeProjects: 'Ver projetos'
  },
  about: {
    title: 'Sobre',
    paragraphs: [
      'Meu interesse principal é o comportamento de sistemas quando as coisas acontecem ao mesmo tempo ou dão errado: duas compras disputando a última unidade em estoque, um evento que precisa sair do banco sem se perder, um alerta repetido que não deve abrir duas investigações.',
      'Trabalho com fronteiras explícitas entre domínio, aplicação e infraestrutura, e registro as decisões importantes em ADRs. Prefiro que as regras de arquitetura sejam verificadas por testes, não apenas descritas em documentação.'
    ]
  },
  experience: {
    title: 'Experiência profissional',
    current: 'atual',
    education: 'Formação'
  },
  projects: {
    title: 'Projetos',
    intro:
      'Três projetos independentes, cada um com uma preocupação de engenharia diferente. São projetos de estudo e estão em desenvolvimento; cada estudo de caso separa o que está implementado do que está planejado.',
    repository: 'Repositório',
    caseStudy: 'Estudo de caso',
    viewAll: 'Ver todos os projetos'
  },
  caseStudy: {
    overview: 'Visão geral',
    problem: 'Problema',
    objectives: 'Objetivos',
    architecture: 'Arquitetura',
    stack: 'Tecnologias',
    features: 'Funcionalidades principais',
    decisions: 'Decisões de engenharia',
    challenges: 'Desafios',
    testing: 'Estratégia de testes',
    status: 'Estado atual da implementação',
    future: 'Próximos passos',
    repository: 'Repositório',
    repositoryText: 'O código-fonte completo, os ADRs e o roadmap estão no GitHub.',
    context: 'Contexto',
    decision: 'Decisão',
    tradeoff: 'Custo',
    source: 'Fonte',
    backToProjects: 'Todos os projetos',
    contents: 'Nesta página',
    legend: 'Legenda',
    otherProjects: 'Outros projetos'
  },
  evidence: {
    verified: 'Verificado',
    implemented: 'Implementado',
    documented: 'Decisão documentada',
    planned: 'Planejado',
    legendText:
      '"Implementado" significa que o código e os testes estão no repositório; não indica uso em produção.'
  },
  skills: {
    title: 'Tecnologias',
    intro:
      'Organizadas por domínio. A lista reflete as tecnologias usadas nos projetos desta página.'
  },
  contact: {
    title: 'Contato',
    text: 'Para oportunidades e conversas técnicas, os canais abaixo são os melhores caminhos.',
    email: 'E-mail'
  },
  footer: {
    builtWith: 'Feito com React, TypeScript e Vite. Código-fonte deste site:',
    source: 'repositório'
  },
  notFound: {
    title: 'Página não encontrada',
    text: 'O endereço acessado não existe ou foi movido.',
    back: 'Voltar ao início'
  }
} as const

type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Widen<U>[]
    : { readonly [K in keyof T]: Widen<T[K]> }

export type Messages = Widen<typeof ptBR>
