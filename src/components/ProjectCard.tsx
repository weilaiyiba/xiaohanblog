type ProjectCardProps = {
  title: string;
  description: string;
  stack: string[];
};

export function ProjectCard({ title, description, stack }: ProjectCardProps) {
  return (
    <div className="card px-6 py-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2 text-xs text-neon-400">
        {stack.map((item) => (
          <span key={item} className="rounded-full border border-base-800 px-2 py-1">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
