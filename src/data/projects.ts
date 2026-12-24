export type Project = {
  /** Identificador único e estável — usado como key da lista. */
  id: string;
  /** Nome do projeto. */
  title: string;
  /** Descrição. Quebras de linha são preservadas no modal. */
  description: string;
  /** Stacks utilizadas. As 3 primeiras aparecem no card; todas aparecem no modal. */
  technologies: string[];
  /** Opcional. Caminho em /public (ex.: "/projects/meu-projeto.png") ou URL externa. */
  imageUrl?: string;
  /** Opcional. Link do projeto no ar. */
  projectUrl?: string;
  /** Opcional. Link do repositório. */
  githubUrl?: string;
};

/**
 * Os projetos exibidos na seção "Projetos Realizados".
 * A ordem deste array é a ordem que aparece na página.
 *
 * Para adicionar um projeto: copie um bloco abaixo, troque os valores e
 * faça o deploy. Não há banco de dados nem painel admin.
 */
export const projects: Project[] = [
  {
    id: "central-emails-cloudflare",
    title: "Central de E-mails & Farm (Cloudflare)",
    description:
      "Sistema serverless de geração e gerenciamento de e-mails em massa publicado 100% na Cloudflare, combinando Email Routing (Catch-All), Cloudflare Workers e Cloudflare KV — sem necessidade de VPS.\n\nConta com arquitetura multi-operador (cadastro, autenticação com tokens assinados via HMAC e isolamento total de dados por usuário + modo Super Admin), criação de endereços personalizados e geração em lote sem colisão com histórico organizado por lotes.\n\nTodos os e-mails recebidos no domínio são processados automaticamente pelo Worker com decodificação MIME e extração automática de códigos de verificação em tempo real, acessíveis pelo feed ao vivo ou por caixa de entrada individual.",
    technologies: [
      "Cloudflare Workers",
      "Cloudflare KV",
      "Email Routing",
      "JavaScript",
      "Serverless",
      "API REST",
      "HTML5",
      "CSS3",
    ],
    imageUrl: "/projects/portal-pequi-mail.png",
    projectUrl: "https://painel.portalpequi.com/",
  },
  {
    id: "cpu-temp-linux",
    title: "CPU-TEMP — Adaptador Linux (Rise Mode)",
    description:
      "Driver não oficial e open-source (MIT) para Linux que habilita o display digital do Rise Mode Air Cooler Temp 6 (USB HID 1A2C:4984), originalmente compatível apenas com Windows.\n\nO protocolo foi descoberto por engenharia reversa e reimplementado em Python puro, sem dependências externas, comunicando-se diretamente com o kernel via /dev/hidraw e lendo sensores nativos (hwmon, RAPL e /proc/stat). Roda em segundo plano como serviço systemd e conta com recuperação automática via reset USB caso o firmware do display trave.\n\nInclui painel gráfico em GTK para acompanhar as leituras e alternar entre °C/°F e W/% em tempo real (via helper com polkit), testes automatizados e site com passo a passo de instalação em um único comando.",
    technologies: [
      "Python",
      "Linux",
      "USB HID",
      "GTK",
      "systemd",
      "Engenharia Reversa",
      "Shell Script",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    imageUrl: "/projects/cpu-temp-linux.png",
    projectUrl: "https://cputemp-adp.netlify.app/",
    githubUrl: "https://github.com/Shotby123768/CPU_Temp-rise-mode",
  },
  {
    id: "portfolio-leon-editor",
    title: "Portfólio — Leon Editor",
    description:
      "Site e portfólio profissional desenvolvido sob medida para o editor de vídeo Leandro Fonseca (Leon), pensado para destacar trabalhos em vídeo e facilitar a conversão de orçamentos.\n\nA interface traz identidade cinematográfica em tema escuro, viewfinder de câmera com timecode em tempo real, galeria filtrável com 15 vídeos em 4 categorias (VSL & Anúncios, Reels, Institucional e Cursos) com player modal integrado ao Google Drive, além de seções de serviços, processo criativo e contato direto via WhatsApp e Instagram.\n\nConstruído em HTML5, CSS3 e JavaScript puro — sem dependências pesadas — garantindo carregamento rápido, animações suaves e responsividade completa.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "UI/UX Design",
      "Google Drive Embed",
      "Netlify",
    ],
    imageUrl: "/projects/leon-editor.png",
    projectUrl: "https://leoneditor.netlify.app/",
  },
  {
    id: "sistema-agentico-odr",
    title: "Sistema Agêntico de ODR (Organic Direct Response)",
    description:
      "Sistema agêntico de ODR (Organic Direct Response) com base de Inteligência Artificial, desenvolvido em conjunto com Rodrigo Cortes (@orodrigo.cortes).\n\nA operação é centralizada em uma Torre de Controle em tempo real rodando em infraestrutura Linux, orquestrando múltiplas automações autônomas: fábrica automatizada de vídeos (Flow), postador contínuo com controle de fila e trava de IP/Proxy via AdsPower, coletor de métricas e QA automatizado em ambiente headless (Xvfb), planejador diário de produção e offload automático para o Google Drive.\n\nConta ainda com bots no Telegram para alertas e inbox operacional, além de um Watchdog 24/7 capaz de detectar falhas e executar autocorreções automaticamente.",
    technologies: [
      "Agentes de IA",
      "Linux",
      "AdsPower",
      "Xvfb",
      "Telegram Bots",
      "Automação",
      "Watchdog 24/7",
      "Google Drive",
    ],
    imageUrl: "/projects/odr-torre-de-controle.png",
  },
  {
    id: "sofia-atendimento-odontologico",
    title: "Sofia — Agente de Atendimento (Odontologia)",
    description:
      "Assistente virtual via WhatsApp desenvolvida para uma clínica de odontologia, responsável pelo atendimento automatizado do paciente: consulta de cadastro, verificação de agenda, marcação e desmarcação de consultas e categorização de tipos de agendamento.\n\nIntegração direta com o sistema de gestão da clínica (Clinicorp) via webhooks. Helena CRM para controle de atendimentos e histórico de pacientes. Supabase para armazenamento de dados e n8n para orquestração de fluxos de atendimento.",
    technologies: ["n8n", "WhatsApp Business API", "Clinicorp", "Helena CRM", "Supabase","webhooks"],
    imageUrl: "/projects/projetoodonto.png",
  },
  {
    id: "automacao-agente-ligacoes",
    title: "Automação / Agente de Ligações",
    description:
      "Sistema de automação de atendimento, com integração de ligações telefônicas via Twilio.\n\n Osistema realizava 15 discagens por minuto, integrado a planilha do google sheets. Atendia e classificava as ligações, tirava duvidas e respondias os leads, para qualifica-los.\n\nO sistema também integrava com o Supabase para armazenar os dados das ligações e dos leads, e com o Retell AI para gerar respostas automáticas baseadas em inteligência artificial.",
    technologies: ["n8n", "PostgreSQL", "Twilio", "Supabase", "sheets google", "Retell AI","webhooks"],
    imageUrl: "/projects/samuelprojeto.png",
  },
  {
    id: "automacao-docs-assinatura",
    title: "Automação de Geração de Documentos e Assinatura",
    description:
      "Sistema desenvolvido para um escritório de advocacia que automatiza a geração de documentos jurídicos (procurações, termos de hipossuficiência, contratos) a partir de templates HTML dinâmicos, com conversão para PDF, armazenamento em nuvem e assinatura eletrônica.\n\nInclui também integração de atendimento via WhatsApp Business/Chatwoot com templates de mensagem Meta.",
    technologies: ["n8n", "PDF.co", "Supabase", "Google Drive API", "ZapSign", "WhatsApp Business API", "Chatwoot","webhooks"],
    imageUrl: "/projects/projetochon.png",
  },
  {
    id: "auto-flow-comuni",
    title: "Auto Flow (Comuni)",
    description:
      "Sistema/ PLUGIN  do google utilizado para geração e produção automatizada de videos no Flow.\n\nO S/istema utilizava, pré mapeamento da página, para realizar a geração e pdoução do video de acordo com a configuração.",
    technologies: ["Claude AI", "javascript", "typescript", "Next.js","TailwindCSS","HTML5"],
    imageUrl: "/projects/muniflow.png",
  },
  {
    id: "hub-comuni",
    title: "Hub Comuni",
    description:
      "Sistema de contratação de serviços de produção de vídeo de TTKS.\n O sistema integrava Usuarios a marcas, por meio de campanhas abertas pelas marcas, aprovadas pelo ADM, os Usuarios se candidatavam e realizavão produção de videos para as marcas contratantes da campanha.",
    technologies: ["Claude AI", "Supabase", "javascript", "typescript", "Next.js","TailwindCSS"],
    imageUrl: "/projects/projetocomuni.jpg",
  },
  {
    id: "conversor-moeda",
    title: "Site de Conversão de Moeda",
    description:
      "Conversor simpples de moeda, com integração a API. O sistema realizava a conversão de acordo com a moeda selecionada pelo usuario.",
    technologies: ["javascript", "typescript", "Next.js","TailwindCSS","HTML5","API","Claude code"],
  },
  {
    id: "Pandora",
    title: "Pandora",
    description:
      "Sistema de motion control. em massa.\n\nO sistema integrava o Klig AI, para geração de copia de movimentos de videos para 9 avatares, tornando a produção em massa de 9 videos aparte de 1.",
    technologies: ["n8n", "Supabase","webhooks", "Claude AI", "Klig AI", "javascript", "typescript", "Next.js","TailwindCSS"],
  
  },
];
