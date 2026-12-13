import { RotateCcw, Sliders } from 'lucide-react';
import type { AgentConfigLevers } from '../engine/types';

interface AgentTuningPanelProps {
  levers: AgentConfigLevers;
  onChange: (next: AgentConfigLevers) => void;
  onReset: () => void;
}

export function AgentTuningPanel({ levers, onChange, onReset }: AgentTuningPanelProps) {
  return (
    <div className="rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5">
      <div className="flex items-center justify-between border-b border-[#EAEAEA] dark:border-[#222222] pb-3.5">
        <div className="flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#0070F3]" />
          <h2 className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
            Agent Policy &amp; RAG Levers
          </h2>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 rounded-md border border-[#EAEAEA] dark:border-[#222222] px-2.5 py-1 text-xs font-medium text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED] transition-colors"
        >
          <RotateCcw className="h-3 w-3" />
          Reset
        </button>
      </div>

      <div className="mt-4 space-y-5">
        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="embed-thresh" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Vector Similarity Threshold
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.embeddingThreshold.toFixed(2)}
            </span>
          </div>
          <input
            id="embed-thresh"
            type="range"
            min={0.60}
            max={0.95}
            step={0.01}
            value={levers.embeddingThreshold}
            onChange={(e) =>
              onChange({ ...levers, embeddingThreshold: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
          <p className="mt-1 text-[11px] text-[#666666] dark:text-[#888888]">
            Cosine cut-off for MultiVendorX SKU &amp; Moodle syllabus matching.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="guard-strict" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Guardrail Strictness
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              Level {levers.guardrailStrictness}/10
            </span>
          </div>
          <input
            id="guard-strict"
            type="range"
            min={1}
            max={10}
            step={1}
            value={levers.guardrailStrictness}
            onChange={(e) =>
              onChange({ ...levers, guardrailStrictness: Number(e.target.value) })
            }
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
          <p className="mt-1 text-[11px] text-[#666666] dark:text-[#888888]">
            Enforces JSON schema validation &amp; payout/grading policy gates.
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs">
            <label htmlFor="mem-turns" className="font-medium text-[#171717] dark:text-[#EDEDED]">
              Conversation Memory Turns
            </label>
            <span className="font-mono tabular-nums text-[#0070F3]">
              {levers.memoryTurns} turns
            </span>
          </div>
          <input
            id="mem-turns"
            type="range"
            min={2}
            max={12}
            step={1}
            value={levers.memoryTurns}
            onChange={(e) => onChange({ ...levers, memoryTurns: Number(e.target.value) })}
            className="mt-2 w-full accent-[#0070F3] cursor-pointer"
          />
          <p className="mt-1 text-[11px] text-[#666666] dark:text-[#888888]">
            Multi-turn context retained per vendor, learner, or buyer session.
          </p>
        </div>

        <div className="space-y-3 border-t border-[#EAEAEA] dark:border-[#222222] pt-4">
          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Streaming Edge Inference
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Cuts TTFT latency by 32% via SSE token streaming
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.streamingEdgeEnabled}
              onChange={(e) =>
                onChange({ ...levers, streamingEdgeEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>

          <label className="flex items-center justify-between gap-3 cursor-pointer">
            <div>
              <span className="block text-xs font-medium text-[#171717] dark:text-[#EDEDED]">
                Human Admin Escalation
              </span>
              <span className="block text-[11px] text-[#666666] dark:text-[#888888]">
                Routes borderline payouts &amp; exceptions to marketplace ops
              </span>
            </div>
            <input
              type="checkbox"
              checked={levers.humanEscalationEnabled}
              onChange={(e) =>
                onChange({ ...levers, humanEscalationEnabled: e.target.checked })
              }
              className="h-4 w-4 rounded accent-[#0070F3]"
            />
          </label>
        </div>
      </div>
    </div>
  );
}
