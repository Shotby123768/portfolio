"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github, ImageOff, Lock, PanelsTopLeft, X } from "lucide-react";
import type { Project } from "@/data/projects";

/**
 * Placeholder padrão exibido quando o projeto não tem `imageUrl`.
 * Usado no card e no modal para manter o mesmo visual nos dois lugares.
 */
function ImagePlaceholder({ variant }: { variant: "card" | "modal" }) {
  const isModal = variant === "modal";

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0b1021] to-[#161d33] text-center px-4">
      <div
        className={`rounded-full bg-white/5 border border-white/10 text-zinc-600 ${
          isModal ? "p-4" : "p-3"
        }`}
      >
        <ImageOff className={isModal ? "h-8 w-8" : "h-6 w-6"} />
      </div>
      <p
        className={`font-semibold text-zinc-400 ${
          isModal ? "text-base" : "text-xs"
        }`}
      >
        Projeto privado
      </p>
      <p className={`text-zinc-600 ${isModal ? "text-sm" : "text-[10px]"}`}>
        Imagem não disponível
      </p>
    </div>
  );
}

export function ProjectsSection({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  // Fecha o modal com Esc e trava o scroll do fundo enquanto ele está aberto.
  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [selected]);

  return (
    <section id="projects" className="container mx-auto py-20 px-6">
      <div className="flex items-center gap-4 mb-10">
        <div className="p-3 rounded-lg bg-blue-500/10 text-primary">
          <PanelsTopLeft className="h-6 w-6" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Projetos Realizados
        </h2>
      </div>

      {projects.length === 0 ? (
        <p className="text-muted-foreground">
          Nenhum projeto cadastrado ainda.
        </p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              className="group relative cursor-pointer overflow-hidden rounded-xl bg-card border border-white/5 text-left hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="relative aspect-video w-full overflow-hidden bg-zinc-900/50">
                {project.imageUrl ? (
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <ImagePlaceholder variant="card" />
                )}
                {project.imageUrl && (
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                )}
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-zinc-400 text-sm line-clamp-2">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-1 rounded bg-white/5 text-zinc-300 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      <AnimatePresence>
        {selected && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm"
            />
            <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 pointer-events-none">
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selected.title}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="pointer-events-auto relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b1021] border border-white/10 shadow-2xl custom-scrollbar"
              >
                <div className="relative aspect-video w-full bg-black flex-shrink-0">
                  {selected.imageUrl ? (
                    <Image
                      src={selected.imageUrl}
                      alt={selected.title}
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      className="object-cover"
                    />
                  ) : (
                    <ImagePlaceholder variant="modal" />
                  )}
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Fechar"
                    className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors backdrop-blur-md z-10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="p-8">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                        {selected.title}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {selected.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-[10px] md:text-xs font-medium border border-blue-500/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 flex-shrink-0">
                      {selected.githubUrl && (
                        <a
                          href={selected.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 rounded-lg bg-white/5 hover:bg-white/10 text-white transition-colors border border-white/5"
                          title="Ver Código"
                        >
                          <Github className="h-5 w-5" />
                        </a>
                      )}
                      {selected.projectUrl && (
                        <a
                          href={selected.projectUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-6 py-3 rounded-lg bg-primary hover:bg-blue-600 text-white font-medium transition-colors shadow-lg shadow-blue-500/20 whitespace-nowrap"
                        >
                          Ver Projeto <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      {/* Sem nenhum link: placeholder cinza, não clicável, com tooltip. */}
                      {!selected.githubUrl && !selected.projectUrl && (
                        <div className="relative group">
                          <span
                            role="button"
                            aria-disabled="true"
                            tabIndex={0}
                            aria-describedby={`private-${selected.id}`}
                            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-white/5 text-zinc-500 font-medium border border-white/5 cursor-not-allowed select-none whitespace-nowrap"
                          >
                            <Lock className="h-4 w-4" />
                            Projeto privado
                          </span>

                          <span
                            id={`private-${selected.id}`}
                            role="tooltip"
                            className="pointer-events-none absolute top-full right-0 mt-2 w-max max-w-[16rem] rounded-lg bg-zinc-900 px-3 py-2 text-xs text-zinc-300 border border-white/10 shadow-xl opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0"
                          >
                            Projeto privado — não é possível acessar
                            <span className="absolute -top-1 right-6 h-2 w-2 rotate-45 bg-zinc-900 border-l border-t border-white/10" />
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-4 text-zinc-300 leading-relaxed">
                    <p className="whitespace-pre-wrap">{selected.description}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
