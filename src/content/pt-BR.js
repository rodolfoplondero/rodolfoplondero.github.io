import { links } from '../data'

export default {
  meta: {
    title: 'Rodolfo Londero | Senior RPA Engineer, Especialista UiPath',
    description:
      'Engenheiro de RPA sênior especializado em UiPath, C#/.NET e integrações via API. Currículo, projetos e ferramentas open source de Rodolfo Londero.',
  },

  role: 'Senior RPA Engineer · Especialista UiPath',
  tagline:
    'Projeto e desenvolvo automações corporativas de ponta a ponta com UiPath, C#/.NET e integrações via API, da arquitetura ao suporte em produção.',
  location: 'Alegrete, Rio Grande do Sul, Brasil',
  // Leave empty to hide the download button.
  resumeUrl: links.resumePtBr,

  // Same ids as in en.js; see the note there.
  sections: [
    { id: 'sobre', href: '#sobre', label: 'Sobre' },
    { id: 'skills', href: '#skills', label: 'Skills' },
    { id: 'curriculo', href: '#curriculo', label: 'Currículo' },
    { id: 'artigos', href: '#artigos', label: 'Artigos' },
    { id: 'projetos', href: '#projetos', label: 'Projetos' },
    { id: 'analytics', href: '#analytics', label: 'Analytics' },
    { id: 'contato', href: '#contato', label: 'Contato' },
  ],

  ui: {
    aboutTitle: 'Sobre mim',
    viewProjects: 'Ver projetos',
    downloadResume: 'Baixar currículo',
    toggleTheme: 'Alternar modo claro/escuro',
    openMenu: 'Abrir menu',
    language: 'Idioma',
    navProgress: 'Progresso de navegação pelas seções',
    code: 'Código',
    confidential: 'Projeto corporativo — detalhes confidenciais',
    experience: 'Experiência',
    education: 'Formação',
    certifications: 'Certificações',
    active: 'ativo',
    viewDetails: 'Ver detalhes',
    showMore: (count) => `Ver mais (${count})`,
    showLess: 'Ver menos',
    close: 'Fechar',
    contactLead: 'Vamos conversar? Fico à disposição por email ou redes sociais.',
    rights: 'Todos os direitos reservados.',
  },

  analytics: {
    loading: 'Carregando dados do GitHub…',
    errorBefore: 'Não foi possível carregar os dados agora. Eles estão sempre disponíveis no ',
    errorLink: 'meu perfil no GitHub',
    lead: 'Dados do meu GitHub, atualizados semanalmente. Passe o mouse na barra para ver cada linguagem e clique para filtrar os repositórios.',
    repositories: 'repositórios',
    stars: 'estrelas',
    followers: 'seguidores',
    languages: 'linguagens',
    distribution: 'Distribuição de linguagens',
    filtered: (count) => `${count} repositório${count === 1 ? '' : 's'} em`,
    clear: 'limpar filtro',
    total: (count) => `${count} repositórios públicos`,
    sortBy: 'ordenar por',
    sortRecent: 'atualização',
    sortStars: 'estrelas',
    sortName: 'nome',
  },

  articlesUi: {
    title: 'Artigos',
    description: 'Artigos sobre UiPath, RPA e engenharia de automação.',
    all: 'Todos os artigos',
    minutes: (count) => `${count} min de leitura`,
    updated: 'Atualizado em',
    draft: 'Rascunho',
    writtenBy: 'Escrito por',
    views: { one: '{count} visualização', other: '{count} visualizações' },
    reads: { one: '{count} leitura', other: '{count} leituras' },
    rating: {
      title: 'Avalie este artigo',
      stars: ['1 estrela', '2 estrelas', '3 estrelas', '4 estrelas', '5 estrelas'],
      average: {
        one: 'Média {average} de 5 · {count} avaliação',
        other: 'Média {average} de 5 · {count} avaliações',
      },
      thanks: 'Obrigado! Sua nota: {stars} de 5.',
      failed: 'Não foi possível enviar. Um bloqueador de anúncios pode ter impedido.',
    },
    comments: {
      title: 'Comentários',
      note: 'Para comentar, entre com uma conta do GitHub.',
    },
    calculator: {
      title: 'Calculadora: vale a pena automatizar?',
      intro: 'Os números são um exemplo. Troque pelos do seu processo.',
      currency: 'BRL',
      fields: {
        volume: { label: 'Itens por mês', example: 600 },
        minutes: { label: 'Minutos por item, à mão', example: 5 },
        exceptions: { label: 'Itens com exceção (%)', example: 10 },
        hourlyCost: { label: 'Custo da hora de trabalho (R$)', example: 40 },
        development: { label: 'Custo de desenvolvimento (R$)', example: 12000 },
        maintenance: { label: 'Manutenção por mês (R$)', example: 500 },
      },
      results: {
        hours: 'Horas economizadas por mês',
        net: 'Economia por mês, já sem a manutenção',
        payback: 'Prazo de retorno',
      },
      months: { one: '{count} mês', other: '{count} meses' },
      noPayback: 'Não se paga',
      verdicts: {
        automate: { title: 'Automatizar', text: 'O investimento volta em {months}.' },
        wait: {
          title: 'Esperar',
          text: 'O retorno leva {months}. Procure um processo mais frequente ou um jeito mais barato de automatizar este.',
        },
        never: {
          title: 'Esperar',
          text: 'Com esses números, a manutenção consome toda a economia.',
        },
        agent: {
          title: 'Avaliar um agente',
          text: 'Muitos itens ainda parariam em uma pessoa. Veja a causa: se a entrada é texto livre ou sem padrão, um agente pode interpretá-la antes do robô. Se falta dado, corrija a origem.',
        },
      },
      invalid: {
        title: 'Falta um número',
        text: 'Preencha todos os campos com valores a partir de zero. O percentual vai até 100.',
      },
    },
    classifier: {
      title: 'Classificador: exceção de negócio ou de sistema?',
      intro: 'As respostas marcadas são as de uma nota sem número. Troque pelas do seu erro.',
      questions: {
        retry: {
          label: 'Se o robô repetir o mesmo item agora, pode dar certo?',
          options: { no: 'Não', yes: 'Sim', unsure: 'Não sei' },
        },
        others: {
          label: 'Os outros itens estão passando?',
          options: { yes: 'Sim', no: 'Não, param no mesmo erro' },
        },
        saved: {
          label: 'O robô pode ter gravado algo antes de parar?',
          options: { no: 'Não', yes: 'Sim, ou não sei' },
        },
      },
      results: { again: 'O robô deve repetir?', owner: 'Quem resolve' },
      outcomes: {
        business: {
          title: 'Exceção de negócio',
          text: 'Lance uma BusinessRuleException que diga o que corrigir. O robô segue para o próximo item.',
          saved: 'Diga também o que já foi gravado, para ninguém lançar em dobro.',
          again: 'Não',
          owner: 'Quem cuida do dado',
        },
        system: {
          title: 'Exceção de sistema',
          text: 'Deixe o erro subir. O REFramework reinicia as aplicações e tenta de novo, até o limite.',
          saved: 'Antes de repetir, o robô precisa conferir se o item já foi gravado.',
          again: 'Sim, até o limite',
          owner: 'Ninguém, se a nova tentativa passar',
        },
        unsure: {
          title: 'Exceção de sistema, por enquanto',
          text: 'Repetir à toa custa alguns minutos. Desistir cedo deixa para trás um item que podia passar. Se o log mostrar sempre o mesmo dado errado, crie uma validação e lance uma BusinessRuleException.',
          saved: 'Antes de repetir, o robô precisa conferir se o item já foi gravado.',
          again: 'Sim, até o limite',
          owner: 'Quem cuida do robô, se continuar falhando',
        },
        everyItem: {
          title: 'Exceção de sistema, e pare o robô',
          text: 'O problema não está no item. Procure o que todos têm em comum: senha, acesso, tela ou arquivo de entrada. Com um limite de erros seguidos, o robô para sozinho.',
          saved: 'Antes de rodar de novo, confira se os itens que falharam já foram gravados.',
          again: 'Só depois de corrigir a causa',
          owner: 'Quem cuida do robô ou do sistema',
        },
      },
    },
    contact: 'Contato',
  },

  about: `Sou Engenheiro de RPA sênior, especializado em UiPath, com experiência no desenho,
desenvolvimento e suporte de automações de nível corporativo em ambientes complexos. Foco em
soluções robustas e escaláveis com UiPath REFramework, estendidas por integrações via API e
componentes customizados em C#, VB.NET e Python — reduzindo a dependência de interface e
fortalecendo processos críticos de finanças, operações, RH e supply chain. Trabalho com
bibliotecas reutilizáveis e CI/CD via Azure DevOps, em ambientes ágeis (Scrum/Kanban).`,

  skills: [
    {
      icon: 'monitor',
      category: 'RPA & Automação',
      items: [
        'UiPath',
        'REFramework',
        'Orchestrator',
        'Document Understanding',
        'Agent Builder',
        'Power Automate',
      ],
    },
    {
      icon: 'terminal',
      category: 'Linguagens & .NET',
      items: ['C#', 'VB.NET', '.NET', 'Python', 'TypeScript', 'Rust', 'VBA'],
    },
    {
      icon: 'server',
      category: 'Integrações & DevOps',
      items: ['SQL', 'API REST', 'SAP', 'SharePoint', 'Azure DevOps', 'Git'],
    },
    {
      icon: 'terminal',
      category: 'Desenvolvimento assistido por IA',
      items: ['Claude Code', 'Claude Skills', 'Subagents', 'GitHub Copilot'],
    },
  ],

  projects: [
    {
      title: 'Automação Financeira em Escala',
      description:
        'Mais de 200 automações em produção em finanças, operações, RH e supply chain, com integrações via API para depender menos de interface.',
      tags: ['UiPath', 'REFramework', 'SAP', '.NET'],
    },
    {
      title: 'Automações Cross-Plataforma',
      description:
        'Automação de ponta a ponta entre Salesforce, SAP, ServiceNow e Microsoft 365, com componentes customizados e suporte em produção.',
      tags: ['UiPath', 'Salesforce', 'C#', 'Python'],
    },
    {
      title: 'Biblioteca de Componentes Reutilizáveis',
      description:
        'Bibliotecas compartilhadas, padrões de code review e CI/CD no Azure DevOps para um time de automação.',
      tags: ['Azure DevOps', 'Git', 'UiPath', 'Governança'],
    },
    {
      title: 'Open With External Application',
      description:
        'Extensão do VS Code para Windows que abre arquivos em qualquer aplicativo instalado.',
      tags: ['TypeScript', 'VS Code', 'PowerShell'],
      repo: links.openWithExternal,
      demo: links.openWithExternalMarketplace,
      demoLabel: 'Marketplace',
    },
    {
      title: 'cleanr',
      description:
        'Libera espaço ocupado por caches de desenvolvimento e acha pacotes NuGet do UiPath sem uso.',
      tags: ['Rust', 'CLI', 'Windows'],
      repo: links.cleanr,
    },
    {
      title: 'images-organizer',
      description:
        'Sugere uma ordem para centenas de fotos de um evento usando reconhecimento facial, pose e semelhança de imagem.',
      tags: ['Python', 'InsightFace', 'Windows'],
      repo: links.imagesOrganizer,
    },
    {
      title: 'Harness x-ray',
      description:
        'Mapeia skills, plugins, servidores MCP e hooks de qualquer agente de código e mostra quanto cada um custa e o que limpar.',
      tags: ['Python', 'JavaScript', 'Agent Skills'],
      repo: links.harnessXray,
    },
  ],

  experience: [
    {
      role: 'Senior RPA Engineer',
      company: 'TQA',
      period: 'Abr 2026 — atual',
      current: true,
      description:
        'Desenvolvimento de automações corporativas com arquitetura UiPath e integrações via API.',
      context: 'Remoto · Consultoria de automação (setor financeiro dos EUA)',
      details: [
        'Desenvolvo automações em REFramework para cooperativas de crédito (credit unions) dos EUA nos sistemas Origence e Symitar. Trabalho direto com as áreas de crédito, finanças e TI no levantamento de requisitos, na escrita de PDD/SDD e nos planos de teste.',
        'Construo fluxos de processamento de documentos e conciliação financeira com UiPath Agent Builder, Document Understanding e checagens via LLM, mantendo trilha de auditoria e regras claras para envio de exceções à revisão humana.',
        'Contribuo para os padrões técnicos e a governança de engenharia do time (arquitetura em camadas, códigos de erro controlados por configuração, convenções de logging, análise estática e CI/CD), ajudando a estender o modelo para um CoE que cobre UiPath, Power Apps, Power Automate e Copilot Studio.',
        'Uso Claude Code e GitHub Copilot na rotina de desenvolvimento, configurando servidores MCP, tools e skills reutilizáveis para gerar código dentro dos padrões do projeto e agilizar revisões técnicas.',
      ],
    },
    {
      role: 'ITS Analyst (RPA / Automation Engineer)',
      company: 'Ball Corporation',
      period: 'Jun 2023 — Abr 2026',
      description:
        'Suporte e evolução de um portfólio de 200+ automações em produção, com soluções UiPath (REFramework) sobre .NET, integrações via API (SAP, SharePoint, SuccessFactors, Microsoft 365) e code review no time de automação.',
      context: 'Remoto (Global)',
      details: [
        'Construí e coloquei em produção mais de 20 automações UiPath para áreas globais de finanças, supply chain e corporativo, integrando processos com SAP e REST APIs.',
        'Atuei no suporte L2/L3 de um portfólio global com mais de 200 automações, cuidando de incidentes, análise de causa raiz, integridade de dados e manutenção de SLAs.',
        'Conduzi code reviews e mentorei mais de 5 desenvolvedores júnior em REFramework, modularização e tratamento de exceções.',
        'Trabalhei diariamente em inglês com stakeholders de diferentes países no levantamento de requisitos, desenho técnico, documentação PDD/SDD, testes e entrada em produção.',
      ],
    },
    {
      role: 'RPA Developer',
      company: 'Smarthis',
      period: 'Fev 2022 — Mai 2023',
      description:
        'Liderança de iniciativas de automação ponta a ponta para plataformas corporativas (Salesforce, SAP, ServiceNow, Microsoft 365), com desenvolvimento em UiPath, C#/VB.NET e Python, e suporte a produção em ambientes cloud e on-premises.',
      context: 'Remoto · Consultoria de automação (Vibra Energia e outros clientes)',
      details: [
        'Entreguei projetos UiPath do levantamento de requisitos e documentação PDD/SDD até testes e implantação em produção para clientes corporativos como a Vibra Energia.',
        'Desenvolvi automações em UiPath, C#, VB.NET e Python integradas a sistemas legados, APIs, bancos de dados e aplicações web.',
        'Criei bibliotecas compartilhadas de logging, tratamento de exceções, e-mail, Excel e wrappers de API, reutilizadas pelo time em vários projetos.',
        'Mapeei regras de negócio, exceções e casos de borda junto aos usuários antes do go-live para reduzir falhas em produção.',
      ],
    },
    {
      role: 'Estagiário de Engenharia Elétrica',
      company: 'HCC Solar Energy',
      period: 'Fev 2019 — Ago 2019',
      earlier: true,
      description:
        'Automação da geração de propostas comerciais com VBA e Excel e apoio a projetos de sistemas fotovoltaicos.',
    },
    {
      role: 'PHP Developer',
      company: 'Meta IT Services',
      period: 'Jul 2014 — Set 2014',
      earlier: true,
      description:
        'Desenvolvimento e manutenção de aplicações web em PHP e MySQL, com melhorias em ambientes SAP via ABAP, em equipe ágil (Scrum/Kanban).',
    },
    {
      role: 'Systems Analyst and Developer',
      company: 'WebSeller',
      period: 'Abr 2013 — Jul 2014',
      earlier: true,
      description:
        'Desenvolvimento de aplicações desktop e web com Delphi, PHP, MySQL e PostgreSQL para sistemas de RH, leilões e faturamento de transporte, incluindo integrações via SOAP.',
    },
  ],

  education: [
    {
      degree: 'Mestrado em Engenharia Elétrica',
      institution: 'Universidade Federal de Santa Maria',
      period: 'Ago 2019 — Jan 2022',
    },
    {
      degree: 'Bacharelado em Engenharia Elétrica (Summa Cum Laude)',
      institution: 'Universidade Federal do Pampa',
      period: 'Mar 2015 — Ago 2019',
    },
    {
      degree: 'Especialização em Tecnologias para Aplicações Web (Webmaster)',
      institution: 'Universidade Norte do Paraná',
      period: '2013 — 2014',
    },
    {
      degree: 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
      institution: 'Instituto Federal Farroupilha',
      period: '2010 — 2013',
    },
  ],

  certifications: [
    { name: 'UiPath Specialized AI Associate', issuer: 'UiPath', url: links.uipathAiAssociate },
  ],
}
