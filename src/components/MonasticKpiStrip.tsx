import { Activity, Gauge, ShieldCheck, TrendingUp } from 'lucide-react';
import type { MonasticEvalSummary } from '../engine/types';

interface MonasticKpiStripProps {
  summary: MonasticEvalSummary;
}

export function MonasticKpiStrip({ summary }: MonasticKpiStripProps) {
  const cards = [
    {
      label: 'Agent Precision',
      value: `${summary.agentPrecisionPct.toFixed(1)}%`,
      sub: `Pass rate ${summary.scenarioPassRatePct.toFixed(0)}%`,
      icon: Activity,
      accent: 'text-[#0070F3]',
    },
    {
      label: 'False-Positive Rate',
      value: `${summary.falsePositivePct.toFixed(2)}%`,
      sub: 'Schema & policy guardrail',
      icon: ShieldCheck,
      accent: summary.falsePositivePct <= 2.5 ? 'text-emerald-500' : 'text-amber-500',
    },
    {
      label: 'TTFT Inference',
      value: `${summary.ttftLatencyMs} ms`,
      sub: 'Streaming edge budget < 180 ms',
      icon: Gauge,
      accent: summary.ttftLatencyMs <= 180 ? 'text-emerald-500' : 'text-[#0070F3]',
    },
    {
      label: 'GMV / Learning Uplift',
      value: `+${summary.conversionUpliftPct.toFixed(1)}%`,
      sub: `${summary.autoHandledRequestsPerMo.toLocaleString()} auto reqs/mo`,
      icon: TrendingUp,
      accent: 'text-[#0070F3]',
    },
  ];

  return (
    <section aria-label="Agent Performance KPIs" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-4 transition-colors hover:border-[#CCCCCC] dark:hover:border-[#333333]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#666666] dark:text-[#888888]">
                {card.label}
              </span>
              <Icon className={`h-4 w-4 ${card.accent}`} />
            </div>
            <div className="mt-2 font-mono text-2xl font-semibold tracking-tight tabular-nums text-[#171717] dark:text-[#EDEDED]">
              {card.value}
            </div>
            <div className="mt-1 text-xs text-[#666666] dark:text-[#888888] tabular-nums">
              {card.sub}
            </div>
          </div>
        );
      })}
    </section>
  );
}
