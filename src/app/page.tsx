import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Cpu,
  Database,
  Download,
  FileText,
  Mail,
  MessageSquare,
  PanelsTopLeft,
  Phone,
  Server,
  Terminal,
  Zap,
} from "lucide-react";
import { ProjectsSection } from "@/components/projects-section";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background selection:bg-primary selection:text-white">
      <header className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto flex h-20 items-center justify-between px-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-foreground"
          >
            <span>
              Thiago<span className="text-primary">Cortes</span>.
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#stack"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Stack
            </Link>
            <Link
              href="#projects"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Projetos
            </Link>
            <div className="h-4 w-[1px] bg-border" />
            <Link
              href="/curriculo.pdf"
              target="_blank"
              className="flex items-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary/80 transition-colors border border-border"
            >
              <FileText className="h-4 w-4 text-primary" />
              CV
            </Link>
            <Link
              href="#contact"
              className="rounded-md bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/20"
            >
              Contratar
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1 pt-20">
        <section className="relative flex flex-col items-center justify-center py-20 px-4 text-center overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] -z-10" />

          <div className="mb-8 inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-1.5 text-sm font-medium text-blue-400">
            <Cpu className="mr-2 h-4 w-4" />
            Gestor de Automação &amp; IA
          </div>

          <div className="relative mb-8 h-40 w-40">
            <div className="absolute inset-0 rounded-full bg-gradient-to-b from-primary/20 to-transparent blur-md" />
            <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/10 bg-zinc-900">
              <Image
                src="/profile.png"
                alt="Thiago Cortes"
                fill
                sizes="160px"
                className="object-cover"
                priority
              />
            </div>
            <div className="absolute bottom-2 right-2 h-4 w-4 rounded-full bg-green-500 border-2 border-background" />
          </div>

          <h1 className="mb-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
            Thiago <span className="text-primary">Cortes</span>
          </h1>

          <p className="mx-auto max-w-2xl text-lg text-muted-foreground leading-relaxed mb-10">
            Gestor de Automação e Arquiteto de Soluções. Especialista em
            <span className="text-blue-400 font-medium">
              {" "}
              automações de sistemas distribuídos
            </span>{" "}
            e Agentes de IA.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="#contact"
              className="min-w-[180px] inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 text-sm font-semibold text-white transition-all hover:bg-blue-600 shadow-lg shadow-blue-500/25"
            >
              Entrar em Contato
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
            <a
              href="/curriculo.pdf"
              target="_blank"
              className="min-w-[180px] inline-flex h-12 items-center justify-center rounded-lg border border-input bg-secondary px-8 text-sm font-medium text-foreground transition-all hover:bg-accent"
            >
              Download CV
              <Download className="ml-2 h-4 w-4 text-muted-foreground" />
            </a>
          </div>
        </section>

        <section id="stack" className="container mx-auto py-24 px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
              Tech Stack
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Ferramentas selecionadas para construir ecossistemas robustos,
              escaláveis e de alta disponibilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StackCard
              icon={<Zap />}
              label="N8N"
              sub="Backend Orchestration"
              desc="Orquestração de middleware, pipelines de dados e arquitetura de microsserviços low-code."
            />
            <StackCard
              icon={<Cpu />}
              label="AI Agents"
              sub="LLM Engineering"
              desc="Desenvolvimento de agentes autônomos com RAG e function calling."
            />
            <StackCard
              icon={<Database />}
              label="Supabase"
              sub="Database & Auth"
              desc="PostgreSQL gerenciado, implementação de Row Level Security e Edge Functions."
            />
            <StackCard
              icon={<PanelsTopLeft />}
              label="Make"
              sub="Integration"
              desc="Prototipagem rápida de integrações e webhooks para sistemas legados."
            />
            <StackCard
              icon={<MessageSquare />}
              label="Typebot"
              sub="Frontend Conversational"
              desc="Lógica condicional avançada para captura de dados estruturados em interfaces."
            />
            <StackCard
              icon={<Server />}
              label="API & Webhooks"
              sub="Connectivity"
              desc="Design de APIs RESTful e integração assíncrona entre ecossistemas."
            />
            <StackCard
              icon={<Terminal />}
              label="Infrastructure"
              sub="DevOps"
              desc="Gerenciamento de instâncias self-hosted e otimização de latência."
            />
          </div>
        </section>

        <ProjectsSection projects={projects} />

        <section
          id="contact"
          className="py-16 px-6 border-t border-white/5 bg-[#020410] text-white"
        >
          <div className="container mx-auto grid lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl font-bold tracking-tight mb-6 text-white">
                Pronto para escalar sua operação?
              </h2>
              <p className="text-zinc-400 text-lg mb-10 max-w-md">
                Vamos construir um ecossistema inteligente que trabalha por você.
                Entre em contato para discutir como Agentes de IA podem
                transformar seu negócio.
              </p>

              <div className="flex flex-col gap-4">
                <a
                  href="mailto:thiagopco1213@gmail.com"
                  className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/50 group"
                >
                  <div className="p-3 rounded-lg bg-zinc-900 group-hover:bg-primary transition-colors text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <span className="font-medium">thiagopco1213@gmail.com</span>
                </a>

                <a
                  href="https://wa.me/5575998197100"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary/50 group"
                >
                  <div className="p-3 rounded-lg bg-zinc-900 group-hover:bg-primary transition-colors text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs text-zinc-500 uppercase tracking-wider">
                      WhatsApp
                    </span>
                    <span className="font-medium">+55 (75) 9 9819-7100</span>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative rounded-2xl bg-[#0b1021] border border-white/5 p-8 flex items-center gap-6 self-center lg:justify-self-end shadow-xl">
              <div className="h-16 w-16 rounded-full bg-zinc-800 overflow-hidden relative border border-white/10">
                <Image
                  src="/profile.png"
                  alt="Thiago Cortes"
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Thiago PCO</h4>
                <p className="text-primary text-sm">Gestor em Automação</p>
                <p className="text-zinc-500 text-xs mt-4">
                  © 2026 Thiago Pires Cortes de Oliveira.
                  <br />
                  Todos os direitos reservados.
                </p>
              </div>
            </div>
          </div>

          <div className="container mx-auto flex justify-end gap-6 mt-20 text-xs text-zinc-500 font-medium tracking-wide uppercase">
            <Link href="#stack" className="hover:text-white transition-colors">
              Stack
            </Link>
            <Link href="#projects" className="hover:text-white transition-colors">
              Projetos
            </Link>
            <Link
              href="#"
              className="hover:text-white transition-colors flex items-center gap-1"
            >
              Voltar ao Topo <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

function StackCard({
  icon,
  label,
  sub,
  desc,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  desc: string;
}) {
  return (
    <div className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md">
      <div className="mb-6 inline-flex p-3 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1">{label}</h3>
      <p className="text-xs font-bold text-blue-500 uppercase tracking-wider mb-4">
        {sub}
      </p>
      <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  );
}
