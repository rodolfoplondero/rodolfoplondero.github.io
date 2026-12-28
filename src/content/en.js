import { links } from '../data'

export default {
  meta: {
    title: 'Rodolfo Londero | Senior RPA Engineer, UiPath Specialist',
    description:
      'Senior RPA Engineer specialized in UiPath, C#/.NET and API integrations. Résumé, projects and open-source tools by Rodolfo Londero, based in Brazil.',
  },

  role: 'Senior RPA Engineer · UiPath Specialist',
  tagline:
    'I design and build end-to-end enterprise automation with UiPath, C#/.NET and API integrations, from architecture to production support.',
  location: 'Alegrete, Rio Grande do Sul, Brazil',
  // Leave empty to hide the download button.
  resumeUrl: links.resumeEn,

  // Shared by Navbar (link list + scroll-spy) and ProcessFlow (node list +
  // scroll-spy) — the ids must match each section's actual <section id="...">.
  // They are the same in every language so shared links keep working.
  sections: [
    { id: 'sobre', href: '#sobre', label: 'About' },
    { id: 'skills', href: '#skills', label: 'Skills' },
    { id: 'curriculo', href: '#curriculo', label: 'Résumé' },
    // Shown only once there is a published article (src/language.js).
    { id: 'artigos', href: '#artigos', label: 'Articles' },
    { id: 'projetos', href: '#projetos', label: 'Projects' },
    { id: 'analytics', href: '#analytics', label: 'Analytics' },
    { id: 'contato', href: '#contato', label: 'Contact' },
  ],

  ui: {
    aboutTitle: 'About me',
    viewProjects: 'View projects',
    downloadResume: 'Download résumé',
    toggleTheme: 'Toggle light/dark mode',
    openMenu: 'Open menu',
    language: 'Language',
    navProgress: 'Navigation progress through the sections',
    code: 'Code',
    confidential: 'Corporate project — details are confidential',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
    active: 'active',
    viewDetails: 'View details',
    showMore: (count) => `Show more (${count})`,
    showLess: 'Show less',
    close: 'Close',
    contactLead: "Let's talk. You can reach me by email or on social media.",
    rights: 'All rights reserved.',
  },

  analytics: {
    loading: 'Loading GitHub data…',
    errorBefore: 'The data could not be loaded right now. It is always available on ',
    errorLink: 'my GitHub profile',
    lead: 'Data from my GitHub, updated weekly. Hover over the bar to see each language and click to filter the repositories.',
    repositories: 'repositories',
    stars: 'stars',
    followers: 'followers',
    languages: 'languages',
    distribution: 'Language distribution',
    filtered: (count) => `${count} ${count === 1 ? 'repository' : 'repositories'} in`,
    clear: 'clear filter',
    total: (count) => `${count} public repositories`,
    sortBy: 'sort by',
    sortRecent: 'last update',
    sortStars: 'stars',
    sortName: 'name',
  },

  articlesUi: {
    title: 'Articles',
    description: 'Articles about UiPath, RPA and automation engineering.',
    all: 'All articles',
    minutes: (count) => `${count} min read`,
    updated: 'Updated',
    draft: 'Draft',
    writtenBy: 'Written by',
    views: { one: '{count} view', other: '{count} views' },
    reads: { one: '{count} read', other: '{count} reads' },
    rating: {
      title: 'Rate this article',
      stars: ['1 star', '2 stars', '3 stars', '4 stars', '5 stars'],
      average: {
        one: 'Average {average} out of 5 · {count} rating',
        other: 'Average {average} out of 5 · {count} ratings',
      },
      thanks: 'Thank you! Your rating: {stars} out of 5.',
      failed: 'The rating could not be sent. An ad blocker may have stopped it.',
    },
    comments: {
      title: 'Comments',
      note: 'Sign in with a GitHub account to comment.',
    },
    calculator: {
      title: 'Calculator: is it worth automating?',
      intro: 'The numbers are an example. Replace them with the ones from your process.',
      currency: 'USD',
      fields: {
        volume: { label: 'Items per month', example: 600 },
        minutes: { label: 'Minutes per item, by hand', example: 5 },
        exceptions: { label: 'Items with exceptions (%)', example: 10 },
        hourlyCost: { label: 'Hourly labor cost ($)', example: 30 },
        development: { label: 'Development cost ($)', example: 9000 },
        maintenance: { label: 'Maintenance per month ($)', example: 300 },
      },
      results: {
        hours: 'Hours saved per month',
        net: 'Savings per month, after maintenance',
        payback: 'Payback time',
      },
      months: { one: '{count} month', other: '{count} months' },
      noPayback: 'Never pays off',
      verdicts: {
        automate: { title: 'Automate', text: 'The investment is paid back in {months}.' },
        wait: {
          title: 'Wait',
          text: 'Payback takes {months}. Look for a more frequent process, or a cheaper way to automate this one.',
        },
        never: { title: 'Wait', text: 'With these numbers, maintenance eats all the savings.' },
        agent: {
          title: 'Consider an agent',
          text: 'Many items would still stop at a person. Look at the cause: if the input is free text or has no pattern, an agent can interpret it before the robot. If data is missing, fix the source.',
        },
      },
      invalid: {
        title: 'A number is missing',
        text: 'Fill in every field with zero or more. The percentage goes up to 100.',
      },
    },
    classifier: {
      title: 'Classifier: business or system exception?',
      intro:
        'The answers below are for an invoice with no number. Change them to match your error.',
      questions: {
        retry: {
          label: 'If the robot runs the same item again now, can it work?',
          options: { no: 'No', yes: 'Yes', unsure: 'Not sure' },
        },
        others: {
          label: 'Are the other items going through?',
          options: { yes: 'Yes', no: 'No, they stop at the same error' },
        },
        saved: {
          label: 'Could the robot have saved anything before it stopped?',
          options: { no: 'No', yes: 'Yes, or not sure' },
        },
      },
      results: { again: 'Should the robot retry?', owner: 'Who fixes it' },
      outcomes: {
        business: {
          title: 'Business exception',
          text: 'Throw a BusinessRuleException that says what to fix. The robot moves on to the next item.',
          saved: 'Say what was already saved too, so nobody enters it twice.',
          again: 'No',
          owner: 'Whoever owns the data',
        },
        system: {
          title: 'System exception',
          text: 'Let the error go up. REFramework restarts the applications and tries again, up to the limit.',
          saved: 'Before it retries, the robot has to check whether the item was already saved.',
          again: 'Yes, up to the limit',
          owner: 'Nobody, if the retry works',
        },
        unsure: {
          title: 'System exception, for now',
          text: 'A useless retry costs a few minutes. Giving up early leaves behind an item that could have worked. If the log keeps showing the same bad data, add a check and throw a BusinessRuleException.',
          saved: 'Before it retries, the robot has to check whether the item was already saved.',
          again: 'Yes, up to the limit',
          owner: 'Whoever maintains the robot, if it keeps failing',
        },
        everyItem: {
          title: 'System exception, and stop the robot',
          text: 'The item is not the problem. Look for what they all share: password, access, screen or input file. A limit on errors in a row stops the robot for you.',
          saved: 'Before you run it again, check whether the failed items were already saved.',
          again: 'Only after the cause is fixed',
          owner: 'Whoever maintains the robot or the system',
        },
      },
    },
    contact: 'Contact',
  },

  about: `I'm a Senior RPA Engineer specialized in UiPath, with experience designing, building and
supporting enterprise-grade automation in complex environments. I focus on robust, scalable
solutions with UiPath REFramework, extended with API integrations and custom components in C#,
VB.NET and Python. That reduces the dependence on user interfaces and strengthens critical
processes in finance, operations, HR and supply chain. I work with reusable libraries and CI/CD
through Azure DevOps, in agile environments (Scrum/Kanban).`,

  skills: [
    {
      icon: 'monitor',
      category: 'RPA & Automation',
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
      category: 'Languages & .NET',
      items: ['C#', 'VB.NET', '.NET', 'Python', 'TypeScript', 'Rust', 'VBA'],
    },
    {
      icon: 'server',
      category: 'Integrations & DevOps',
      items: ['SQL', 'REST APIs', 'SAP', 'SharePoint', 'Azure DevOps', 'Git'],
    },
    {
      icon: 'terminal',
      category: 'AI-Assisted Development',
      items: ['Claude Code', 'Claude Skills', 'Subagents', 'GitHub Copilot'],
    },
  ],

  projects: [
    {
      title: 'Financial Automation at Scale',
      description:
        '200+ automations in production across finance, operations, HR and supply chain, using API integrations to depend less on user interfaces.',
      tags: ['UiPath', 'REFramework', 'SAP', '.NET'],
    },
    {
      title: 'Cross-Platform Automation',
      description:
        'End-to-end automation across Salesforce, SAP, ServiceNow and Microsoft 365, with custom components and production support.',
      tags: ['UiPath', 'Salesforce', 'C#', 'Python'],
    },
    {
      title: 'Reusable Component Library',
      description:
        'Shared libraries, code review standards and CI/CD in Azure DevOps for an automation team.',
      tags: ['Azure DevOps', 'Git', 'UiPath', 'Governance'],
    },
    {
      title: 'Open With External Application',
      description: 'VS Code extension for Windows that opens files in any installed application.',
      tags: ['TypeScript', 'VS Code', 'PowerShell'],
      repo: links.openWithExternal,
      demo: links.openWithExternalMarketplace,
      demoLabel: 'Marketplace',
    },
    {
      title: 'cleanr',
      description:
        'Reclaims disk space from developer caches and finds unused UiPath NuGet packages.',
      tags: ['Rust', 'CLI', 'Windows'],
      repo: links.cleanr,
    },
    {
      title: 'images-organizer',
      description:
        'Suggests an order for hundreds of event photos using face recognition, pose and image similarity.',
      tags: ['Python', 'InsightFace', 'Windows'],
      repo: links.imagesOrganizer,
    },
    {
      title: 'Harness x-ray',
      description:
        'Maps the skills, plugins, MCP servers and hooks of any coding agent, and shows what each one costs and what to clean up.',
      tags: ['Python', 'JavaScript', 'Agent Skills'],
      repo: links.harnessXray,
    },
  ],

  // Entries marked `earlier` stay behind the "Show more" button.
  experience: [
    {
      role: 'Senior RPA Engineer',
      company: 'TQA',
      period: 'Apr 2026 — present',
      current: true,
      description: 'Building enterprise automation with UiPath architecture and API integrations.',
      context: 'Remote · Automation consultancy (US financial sector)',
      details: [
        'Build REFramework automations for US credit unions running on Origence and Symitar. Work directly with lending, finance and IT teams on requirements gathering, PDD/SDD documentation and test plans.',
        'Design and implement document-processing and financial reconciliation workflows with UiPath Agent Builder, Document Understanding and LLM-based checks, keeping full audit trails and clear rules for routing exceptions to human review.',
        'Contribute to technical standards and engineering governance for the team (layered architecture, config-driven error codes, logging conventions, static analysis and CI/CD), helping extend the model into a CoE framework covering UiPath, Power Apps, Power Automate and Copilot Studio.',
        'Use Claude Code and GitHub Copilot in daily development, configuring MCP servers, tools and reusable skills to generate code aligned with project standards and speed up technical reviews.',
      ],
    },
    {
      role: 'ITS Analyst (RPA / Automation Engineer)',
      company: 'Ball Corporation',
      period: 'Jun 2023 — Apr 2026',
      description:
        'Support and evolution of a portfolio of 200+ automations in production, with UiPath (REFramework) solutions on .NET, API integrations (SAP, SharePoint, SuccessFactors, Microsoft 365) and code review within the automation team.',
      context: 'Remote (Global)',
      details: [
        'Built and deployed 20+ UiPath automations to production for global finance, supply chain and corporate functions, integrating processes with SAP and REST APIs.',
        'Provided L2/L3 support for a global portfolio of 200+ automations, handling incidents, root-cause analysis, data integrity and SLA maintenance.',
        'Led code reviews and mentored 5+ junior developers on REFramework, modular design and exception handling.',
        'Worked daily in English with stakeholders across multiple countries on requirements gathering, technical design, PDD/SDD documentation, testing and production rollout.',
      ],
    },
    {
      role: 'RPA Developer',
      company: 'Smarthis',
      period: 'Feb 2022 — May 2023',
      description:
        'Led end-to-end automation initiatives for enterprise platforms (Salesforce, SAP, ServiceNow, Microsoft 365), developing in UiPath, C#/VB.NET and Python, with production support in cloud and on-premises environments.',
      context: 'Remote · Automation consultancy (Vibra Energia and other clients)',
      details: [
        'Delivered UiPath projects from requirements gathering and PDD/SDD documentation through testing and production deployment for enterprise clients including Vibra Energia.',
        'Developed automations in UiPath, C#, VB.NET and Python integrated with legacy systems, APIs, databases and web applications.',
        'Created shared libraries for logging, exception handling, email, Excel and API wrappers, reused by the team across multiple projects.',
        'Mapped business rules, exceptions and edge cases with end users prior to go-live to reduce production failures.',
      ],
    },
    {
      role: 'Electrical Engineering Intern',
      company: 'HCC Solar Energy',
      period: 'Feb 2019 — Aug 2019',
      earlier: true,
      description:
        'Automated the generation of commercial proposals with VBA and Excel, and supported photovoltaic system projects.',
    },
    {
      role: 'PHP Developer',
      company: 'Meta IT Services',
      period: 'Jul 2014 — Sep 2014',
      earlier: true,
      description:
        'Development and maintenance of web applications in PHP and MySQL, with improvements to SAP environments through ABAP, in an agile team (Scrum/Kanban).',
    },
    {
      role: 'Systems Analyst and Developer',
      company: 'WebSeller',
      period: 'Apr 2013 — Jul 2014',
      earlier: true,
      description:
        'Development of desktop and web applications with Delphi, PHP, MySQL and PostgreSQL for HR, auction and transport billing systems, including SOAP integrations.',
    },
  ],

  education: [
    {
      degree: 'M.Sc. in Electrical Engineering',
      institution: 'Universidade Federal de Santa Maria',
      period: 'Aug 2019 — Jan 2022',
    },
    {
      degree: "Bachelor's Degree in Electrical Engineering (Summa Cum Laude)",
      institution: 'Universidade Federal do Pampa',
      period: 'Mar 2015 — Aug 2019',
    },
    {
      degree: 'Postgraduate Certificate in Web Application Technologies (Webmaster)',
      institution: 'Universidade Norte do Paraná',
      period: '2013 — 2014',
    },
    {
      degree: 'Associate Degree in Systems Analysis and Development',
      institution: 'Instituto Federal Farroupilha',
      period: '2010 — 2013',
    },
  ],

  certifications: [
    { name: 'UiPath Specialized AI Associate', issuer: 'UiPath', url: links.uipathAiAssociate },
  ],
}
