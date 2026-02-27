import { FadeIn } from "@/components/FadeIn";
import { Trans } from "@/components/Trans";

export const metadata = {
  title: "About"
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <FadeIn>
        <h1 className="text-3xl font-semibold">
          <Trans zh="关于 Xiaohan" en="About Xiaohan" />
        </h1>
        <p className="mt-4 text-zinc-300">
          <Trans
            zh="我专注于 Python、Java、爬虫与 AI 自动化。借助 Codex，我能更快交付脚本、数据处理和小工具，同时保证稳定性。"
            en="I specialize in Python, Java, web crawling, and AI automation. With Codex I ship scripts, data processing pipelines, and small tools faster without sacrificing reliability."
          />
        </p>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="card px-6 py-5">
            <h3 className="text-lg font-semibold">
              <Trans zh="服务能力" en="Services" />
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-zinc-400">
              <li>
                <Trans zh="自动化脚本与内部工具" en="Automation scripts & internal tools" />
              </li>
              <li>
                <Trans zh="数据爬取与清洗规范化" en="Data crawling & normalization" />
              </li>
              <li>
                <Trans zh="AI 辅助流程与原型" en="AI-assisted workflows & prototypes" />
              </li>
              <li>
                <Trans zh="监控、告警与数据管线" en="Monitoring, alerts, and data pipelines" />
              </li>
            </ul>
          </div>
          <div className="card px-6 py-5">
            <h3 className="text-lg font-semibold">
              <Trans zh="联系方式" en="Contact" />
            </h3>
            <p className="mt-3 text-sm text-zinc-400">
              <Trans zh="邮箱：hello@xiaohan.dev" en="Email: hello@xiaohan.dev" />
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              <Trans zh="微信：xiaohan-tech" en="WeChat: xiaohan-tech" />
            </p>
            <p className="mt-2 text-sm text-zinc-400">
              <Trans zh="所在地：中国" en="Based in: China" />
            </p>
          </div>
        </div>
      </FadeIn>
    </div>
  );
}
