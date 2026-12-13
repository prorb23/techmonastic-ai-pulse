import { useEffect, useMemo, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { AgentTuningPanel } from './components/AgentTuningPanel';
import { HookScenarioConsole } from './components/HookScenarioConsole';
import { MonasticHeader } from './components/MonasticHeader';
import { MonasticKpiStrip } from './components/MonasticKpiStrip';
import { PipelineStageSvg } from './components/PipelineStageSvg';
import { MONASTIC_AI_TRACKS } from './data/monasticTracks';
import { evaluateMonasticAgent } from './engine/monasticAiEngine';
import type { AgentConfigLevers, MonasticTrackId, ReviewStatus } from './engine/types';

export function App() {
  const [isDark, setIsDark] = useState(true);
  const [activeTrackId, setActiveTrackId] = useState<MonasticTrackId>(MONASTIC_AI_TRACKS[0].id);
  const [leversByTrack, setLeversByTrack] = useState<Record<MonasticTrackId, AgentConfigLevers>>(() => ({
    'multivendorx-fraud-ai': MONASTIC_AI_TRACKS[0].defaultLevers,
    'dualcube-moodle-tutor': MONASTIC_AI_TRACKS[1].defaultLevers,
    'woo-catalog-intent-ai': MONASTIC_AI_TRACKS[2].defaultLevers,
  }));
  const [statuses, setStatuses] = useState<Record<string, ReviewStatus>>({});

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [isDark]);

  const activeTrack = useMemo(
    () => MONASTIC_AI_TRACKS.find((t) => t.id === activeTrackId) ?? MONASTIC_AI_TRACKS[0],
    [activeTrackId],
  );

  const activeLevers = leversByTrack[activeTrack.id];

  const summary = useMemo(
    () => evaluateMonasticAgent(activeTrack, activeLevers, statuses),
    [activeTrack, activeLevers, statuses],
  );

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#000000] text-[#171717] dark:text-[#EDEDED] transition-colors duration-200">
      <MonasticHeader
        tracks={MONASTIC_AI_TRACKS}
        activeTrackId={activeTrack.id}
        onSelectTrack={setActiveTrackId}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <section className="flex flex-col gap-2 rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#0070F3]" />
              <h1 className="text-base font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                {activeTrack.name}
              </h1>
              <span className="rounded border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#111111] px-2 py-0.5 font-mono text-[11px] text-[#666666] dark:text-[#888888]">
                {activeTrack.stackBadge}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#888888]">
              {activeTrack.description}
            </p>
          </div>
          <div className="shrink-0 font-mono text-xs tabular-nums text-[#666666] dark:text-[#888888]">
            {activeTrack.monthlyRequests.toLocaleString()} AI calls/mo
          </div>
        </section>

        <MonasticKpiStrip summary={summary} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <AgentTuningPanel
              levers={activeLevers}
              onChange={(next) =>
                setLeversByTrack((prev) => ({ ...prev, [activeTrack.id]: next }))
              }
              onReset={() =>
                setLeversByTrack((prev) => ({
                  ...prev,
                  [activeTrack.id]: activeTrack.defaultLevers,
                }))
              }
            />
          </div>
          <div className="space-y-6 lg:col-span-8">
            <PipelineStageSvg stages={summary.stages} />
            <HookScenarioConsole
              scenarios={activeTrack.scenarios}
              statuses={statuses}
              onSetStatus={(id, status) =>
                setStatuses((prev) => ({ ...prev, [id]: status }))
              }
            />
          </div>
        </div>
      </main>

      <footer className="border-t border-[#EAEAEA] dark:border-[#222222] py-5 text-center text-xs text-[#666666] dark:text-[#888888]">
        Built by <span className="font-medium text-[#171717] dark:text-[#EDEDED]">Ranit Bhattacharya</span> for{' '}
        <span className="font-medium text-[#171717] dark:text-[#EDEDED]">TechMonastic Solutions</span> · Junior Software Developer Trainee Demo
      </footer>
    </div>
  );
}

export default App;
