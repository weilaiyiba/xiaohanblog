import Link from "next/link";
import { Trans } from "./Trans";

export function CTA() {
  return (
    <div className="card relative overflow-hidden px-6 py-6">
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-neon-500/10 blur-2xl" />
      <h3 className="text-lg font-semibold">
        <Trans zh="需要快速原型或自动化吗？" en="Need a fast prototype or automation?" />
      </h3>
      <p className="mt-2 text-sm text-zinc-400">
        <Trans
          zh="我使用 Codex 快速交付脚本、数据工具与 AI 工作流。"
          en="I ship scripts, data tools, and AI-powered workflows quickly with Codex."
        />
      </p>
      <div className="mt-4">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 rounded-full border border-neon-500/50 px-4 py-2 text-sm text-neon-400 transition hover:bg-neon-500/10"
        >
          <Trans zh="联系 / 项目" en="Contact / Projects" />
        </Link>
      </div>
    </div>
  );
}
