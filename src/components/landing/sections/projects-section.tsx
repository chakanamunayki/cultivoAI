"use client";

import { useId, useState, type ComponentType } from "react";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import {
  landingCardClass,
  landingTitleBandClass,
  type LandingCardVariant,
} from "@/components/landing/ui/landing-card-styles";
import { useModal } from "@/components/landing/ui/modal-provider";
import { Reveal } from "@/components/landing/ui/reveal";
import { SectionHeader } from "@/components/landing/ui/section-header";
import { ProtectedKnowledgeAnimation } from "@/components/landing/ui/service-animations/ProtectedKnowledgeAnimation";
import type { Locale, Project, ProjectInProgress } from "@/content/types";
import { useLocale } from "@/hooks/use-locale";
import { cn } from "@/lib/utils";

// Bespoke animations a project card can render in place of a static image.
const PROJECT_ANIMATIONS: Record<string, ComponentType<{ locale?: Locale }>> = {
  "company-brain": ProtectedKnowledgeAnimation,
};

// On phones the details start folded to keep the page short. From md up they
// are always open and the button is hidden.
function ProjectInProgressCard({ item }: { item: ProjectInProgress }) {
  const { ui } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();
  const titleId = `${id}-title`;
  const detailsId = `${id}-details`;

  return (
    <div
      className={landingCardClass(
        "dark",
        "flex flex-col rounded-[20px] p-6 hover:translate-y-0 hover:bg-[#212121] md:p-8"
      )}
    >
      <span className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#00BCD4]/40 bg-[#00BCD4]/10 px-3 py-1 text-[11px] font-semibold tracking-[0.08em] text-[#00BCD4] uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-[#00BCD4]" />
        {item.status}
      </span>
      <h4 id={titleId} className="mb-3 text-xl leading-tight font-black tracking-tight md:text-2xl">
        {item.title}
      </h4>
      <p className="max-w-3xl text-base leading-relaxed text-white/85">{item.desc}</p>
      {item.screens && item.screens.length > 0 && (
        <figure className="mt-6">
          <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:gap-6">
            {item.screens.map((screen, i) => (
              <Image
                key={screen.src}
                src={screen.src}
                alt={screen.alt}
                width={screen.width}
                height={screen.height}
                sizes={i === 0 ? "(max-width: 768px) 150vw, 65vw" : "(max-width: 768px) 70vw, 22vw"}
                className={cn(
                  "rounded-[16px] border border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.3)] md:h-auto",
                  i === 0
                    ? // Phones show the left part, larger, so the alert can be read.
                      "h-72 w-full object-cover object-left-top md:w-0 md:min-w-0 md:flex-[3]"
                    : "h-auto w-3/4 md:w-0 md:min-w-0 md:flex-1"
                )}
              />
            ))}
          </div>
          {item.screensNote && (
            <figcaption className="mt-3 text-sm text-white/70">{item.screensNote}</figcaption>
          )}
        </figure>
      )}
      {item.details && item.details.length > 0 && (
        <>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls={detailsId}
            aria-describedby={titleId}
            onClick={() => setIsOpen((open) => !open)}
            className="mt-5 inline-flex min-h-11 w-fit items-center gap-2 rounded-full border border-[#00BCD4]/50 px-5 py-2.5 text-sm font-semibold tracking-[0.06em] text-[#00BCD4] uppercase md:hidden"
          >
            {isOpen ? ui.seeLess : ui.seeMore}
            <ChevronDown
              size={18}
              aria-hidden="true"
              className={cn("transition-transform", isOpen && "rotate-180")}
            />
          </button>
          <dl
            id={detailsId}
            className={cn(
              "mt-5 gap-x-10 gap-y-5 border-t border-white/10 pt-5 md:grid md:grid-cols-2",
              isOpen ? "grid" : "hidden"
            )}
          >
            {item.details.map((detail) => (
              <div key={detail.label}>
                <dt className="mb-1 text-[11px] font-semibold tracking-[0.08em] text-[#00BCD4] uppercase">
                  {detail.label}
                </dt>
                <dd className="text-sm leading-relaxed text-white/80 md:text-[15px]">
                  {detail.text}
                </dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </div>
  );
}

export function ProjectsSection() {
  const { content, locale, ui } = useLocale();
  const { openProjectModal } = useModal();

  const handleProjectClick = (project: Project) => {
    openProjectModal(project);
  };

  return (
    <div id="projects" className="border-b border-black/10 bg-white">
      {/* Title Header */}
      <div className="border-b border-black/10 p-8 md:p-12 lg:p-16">
        <Reveal>
          <SectionHeader
            title={content.projectsTitle}
            subtitle={content.projectsSubtitle}
            className="mb-0"
            subtitleClassName="max-w-2xl"
          />
        </Reveal>
      </div>

      {/* Projects List */}
      <div className="space-y-6 p-6 md:p-8 lg:p-10">
        {content.projects.map((project, i) => {
          const variant: LandingCardVariant = i === 0 ? "blue" : "dark";
          const lessonVariant: LandingCardVariant = variant === "blue" ? "dark" : "blue";
          const ProjectAnimation = project.animationKey
            ? PROJECT_ANIMATIONS[project.animationKey]
            : undefined;
          const hasVisual = Boolean(project.image) || Boolean(ProjectAnimation);
          const titleId = `project-title-${i}`;

          return (
            // The whole card opens the project for mouse users; keyboard and
            // screen reader users get the real "See more" button below.
            <article
              key={i}
              aria-labelledby={titleId}
              className={landingCardClass(
                variant,
                "group grid w-full cursor-pointer overflow-hidden rounded-[24px] text-left lg:grid-cols-12 hover:-translate-y-1"
              )}
              onClick={() => handleProjectClick(project)}
            >
              <div
                className={cn(
                  "order-2 flex flex-col justify-center border-t p-6 md:p-8 lg:order-1 lg:border-t-0 lg:p-12",
                  hasVisual ? "lg:col-span-7 lg:border-r" : "lg:col-span-12",
                  variant === "blue" ? "border-white/15" : "border-white/10"
                )}
              >
                <Reveal>
                  <div
                    className={landingTitleBandClass(
                      variant,
                      "-mx-6 mb-4 px-6 py-2 md:-mx-8 md:mb-6 md:px-8 lg:-mx-12 lg:px-12"
                    )}
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold tracking-[0.08em] text-[#FFFFFF] uppercase md:text-xs">
                      <span>{project.status}</span>
                      {project.tags.map((tag) => (
                        <span key={tag} className={variant === "blue" ? "text-white/85" : "text-white/80"}>
                          / {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <h3 id={titleId} className="mb-4 text-3xl leading-tight font-black tracking-tight md:mb-6 md:text-4xl lg:text-5xl">
                    {project.title}
                  </h3>
                  <p
                    className={cn(
                      "max-w-2xl text-lg font-semibold md:text-xl",
                      project.stats ? "mb-0" : "mb-6 md:mb-8",
                      variant === "blue" ? "text-[#18181b]/85" : "text-white/90"
                    )}
                  >
                    {project.desc}
                  </p>

                  {project.stats && project.stats.length > 0 && (
                    <div
                      className="-mx-6 my-6 grid border-y border-white/10 bg-black/25 md:-mx-8 md:my-8 lg:-mx-12"
                      style={{ gridTemplateColumns: `repeat(${project.stats.length}, 1fr)` }}
                    >
                      {project.stats.map((stat, idx) => (
                        <div
                          key={stat.label}
                          className={cn(
                            "py-5 text-center",
                            idx > 0 && "border-l border-white/10"
                          )}
                        >
                          <div className="text-4xl font-black leading-none tracking-tight text-primary md:text-5xl">
                            {stat.value}
                          </div>
                          <div className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-white/50 md:text-[11px]">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={cn(
                        "mb-6 inline-flex items-center gap-2 border-2 px-5 py-2.5 text-sm font-black uppercase tracking-[0.1em] transition-all hover:-translate-y-0.5 md:mb-8",
                        variant === "blue"
                          ? "border-[#18181b] bg-black/5 text-[#18181b] hover:bg-[#18181b] hover:text-white"
                          : "border-primary bg-primary/10 text-primary hover:bg-primary hover:text-black"
                      )}
                    >
                      {ui.detail.visitSite}
                      <ArrowRight size={14} />
                    </a>
                  )}

                  <div className={landingCardClass(lessonVariant, "overflow-hidden rounded-[16px] p-0 hover:translate-y-0")}>
                    <span
                      className={landingTitleBandClass(
                        lessonVariant,
                        "block px-4 py-2 text-xs font-semibold tracking-[0.07em] uppercase md:px-6"
                      )}
                    >
                      {ui.detail.lesson}:
                    </span>
                    <p
                      className={cn(
                        "px-4 pb-4 pt-3 text-sm font-medium italic md:px-6 md:pb-6 md:pt-4 md:text-base",
                        lessonVariant === "blue" ? "text-[#18181b]/85" : "text-white/90"
                      )}
                    >
                      &quot;{project.lessons}&quot;
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-describedby={titleId}
                    onClick={(event) => {
                      event.stopPropagation();
                      handleProjectClick(project);
                    }}
                    className={cn(
                      "mt-6 inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold tracking-[0.06em] uppercase shadow-[0_8px_18px_rgba(15,23,42,0.24)] transition-all hover:-translate-y-0.5 md:mt-8 md:text-base",
                      variant === "blue"
                        ? "bg-[#212121] text-white hover:bg-[#181818]"
                        : "bg-[#00BCD4] text-[#111111] hover:bg-[#00BCD4]"
                    )}
                  >
                    {ui.seeMore}
                    <ArrowUpRight size={18} />
                  </button>
                </Reveal>
              </div>
              {hasVisual && (
                <div
                  className={cn(
                    "relative order-1 h-[300px] overflow-hidden border-b md:h-[400px] lg:order-2 lg:col-span-5 lg:h-auto lg:min-h-[420px] lg:border-b-0",
                    variant === "blue" ? "border-white/15" : "border-white/10"
                  )}
                >
                  {ProjectAnimation ? (
                    <ProjectAnimation locale={locale} />
                  ) : (
                    <>
                      <div className="bg-primary pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-60"></div>
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover animate-scroll-preview contrast-125 grayscale filter transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        loading="lazy"
                      />
                      <div className="absolute right-4 bottom-4 z-20 opacity-0 transition-opacity group-hover:opacity-100">
                        <ArrowRight size={48} className="text-white drop-shadow-md" />
                      </div>
                    </>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Work in progress: small, unnamed, not clickable */}
      {content.projectsInProgress && content.projectsInProgress.length > 0 && (
        <div className="px-6 pb-10 md:px-8 md:pb-12 lg:px-10 lg:pb-14">
          <Reveal>
            <h3 className="mb-5 text-2xl font-black tracking-tight text-[#18181b] uppercase md:mb-6 md:text-3xl">
              {content.projectsInProgressTitle}
            </h3>
            <div className="grid gap-6">
              {content.projectsInProgress.map((item) => (
                <ProjectInProgressCard key={item.title} item={item} />
              ))}
            </div>
          </Reveal>
        </div>
      )}
    </div>
  );
}
