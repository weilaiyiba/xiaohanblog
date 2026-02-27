import { FadeIn } from "@/components/FadeIn";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/projects";
import { Trans } from "@/components/Trans";

export const metadata = {
  title: "Projects"
};

export default function ProjectsPage() {
  return (
    <div className="space-y-10">
      <FadeIn>
        <h1 className="text-3xl font-semibold">
          <Trans zh="项目" en="Projects" />
        </h1>
        <p className="mt-3 text-zinc-400">
          <Trans
            zh="精选自动化、数据工具与 AI 工作流案例。"
            en="Selected work across automation, data tooling, and AI workflows."
          />
        </p>
      </FadeIn>

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project, idx) => (
          <FadeIn key={project.title} delay={0.05 * idx}>
            <ProjectCard {...project} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
