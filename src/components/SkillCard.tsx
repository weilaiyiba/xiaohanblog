import type { ReactNode } from "react";

type SkillCardProps = {
  title: ReactNode;
  description: ReactNode;
};

export function SkillCard({ title, description }: SkillCardProps) {
  return (
    <div className="card px-6 py-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-zinc-400">{description}</p>
    </div>
  );
}
