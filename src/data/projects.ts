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
