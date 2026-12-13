import { CheckCircle2, Flag, RotateCcw, Webhook } from 'lucide-react';
import type { AgentEvalScenario, ReviewStatus } from '../engine/types';

interface HookScenarioConsoleProps {
  scenarios: AgentEvalScenario[];
  statuses: Record<string, ReviewStatus>;
  onSetStatus: (id: string, status: ReviewStatus) => void;
}

export function HookScenarioConsole({
  scenarios,
  statuses,
  onSetStatus,
}: HookScenarioConsoleProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center gap-2 border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <Webhook className="h-4 w-4 text-[#0070F3]" />
        <div>
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Plugin Hook AI Evaluation Console
          </h2>
          <p className="text-xs text-[#666666] dark:text-[#888888]">
            Inspect live WordPress / Moodle hook payloads and approve or flag agent JSON outputs
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-3">
        {scenarios.map((item) => {
          const status = statuses[item.id] ?? item.defaultStatus;
          const badgeStyle =
            status === 'approved'
              ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
              : status === 'flagged'
                ? 'border-rose-500/30 bg-rose-500/10 text-rose-500'
                : 'border-amber-500/30 bg-amber-500/10 text-amber-500';

          return (
            <div
              key={item.id}
              className="rounded-md border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#050505] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold text-[#171717] dark:text-[#EDEDED]">
                    {item.id}
                  </span>
                  <span className="rounded border border-[#EAEAEA] dark:border-[#2A2A2A] px-1.5 py-0.5 font-mono text-[10px] text-[#666666] dark:text-[#888888]">
                    {item.pluginHook}
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#666666] dark:text-[#888888]">
                    Sim {item.confidenceScore.toFixed(2)}
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase ${badgeStyle}`}
                  >
                    {status}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSetStatus(item.id, 'approved')}
                    className="inline-flex items-center gap-1 rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#111111] px-2 py-1 text-[11px] font-medium text-[#171717] dark:text-[#EDEDED] hover:border-emerald-500/60 hover:text-emerald-500 transition-colors"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetStatus(item.id, 'flagged')}
                    className="inline-flex items-center gap-1 rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#111111] px-2 py-1 text-[11px] font-medium text-[#171717] dark:text-[#EDEDED] hover:border-rose-500/60 hover:text-rose-500 transition-colors"
                  >
                    <Flag className="h-3 w-3" />
                    Flag
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetStatus(item.id, 'pending')}
                    aria-label={`Reset ${item.id}`}
                    className="inline-flex items-center rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FFFFFF] dark:bg-[#111111] p-1 text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <p className="mt-2 text-xs text-[#333333] dark:text-[#CCCCCC]">
                {item.userPrompt}
              </p>

              <div className="mt-3 grid grid-cols-1 gap-2 md:grid-cols-2">
                <div className="rounded border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#0070F3]">
                    Agent JSON Output
                  </div>
                  <pre className="mt-1 overflow-x-auto font-mono text-[11px] text-[#171717] dark:text-[#EDEDED] whitespace-pre-wrap break-all">
                    {item.agentOutputJson}
                  </pre>
                </div>
                <div className="rounded border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-2.5">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-500">
                    Expected Schema
                  </div>
                  <pre className="mt-1 overflow-x-auto font-mono text-[11px] text-[#171717] dark:text-[#EDEDED] whitespace-pre-wrap break-all">
                    {item.expectedSchemaMatch}
                  </pre>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
