import { Boxes, Moon, Sun } from 'lucide-react';
import type { MonasticAiTrack, MonasticTrackId } from '../engine/types';

interface MonasticHeaderProps {
  tracks: MonasticAiTrack[];
  activeTrackId: MonasticTrackId;
  onSelectTrack: (id: MonasticTrackId) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function MonasticHeader({
  tracks,
  activeTrackId,
  onSelectTrack,
  isDark,
  onToggleTheme,
}: MonasticHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF]/85 dark:bg-[#000000]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#EAEAEA] dark:border-[#333333] bg-[#000000] dark:bg-[#FFFFFF] text-[#FFFFFF] dark:text-[#000000]">
              <Boxes className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold tracking-tight text-[#171717] dark:text-[#EDEDED]">
                  MonasticAI Pulse
                </span>
                <span className="rounded-full border border-[#0070F3]/30 bg-[#0070F3]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#0070F3]">
                  TECHMONASTIC
                </span>
              </div>
              <p className="text-xs text-[#666666] dark:text-[#888888]">
                MultiVendorX · DualCube Moodle LMS · WooCommerce AI Agent Studio
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="inline-flex lg:hidden items-center gap-1.5 rounded-md border border-[#EAEAEA] dark:border-[#2A2A2A] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-medium text-[#171717] dark:text-[#EDEDED]"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <nav
            aria-label="TechMonastic AI Tracks"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#EAEAEA] dark:border-[#222222] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-1"
          >
            {tracks.map((track) => {
              const active = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => onSelectTrack(track.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[#171717] text-[#FFFFFF] dark:bg-[#EDEDED] dark:text-[#000000] shadow-sm'
                      : 'text-[#666666] dark:text-[#888888] hover:text-[#171717] dark:hover:text-[#EDEDED]'
                  }`}
                >
                  {track.shortLabel}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="hidden lg:inline-flex items-center gap-1.5 rounded-md border border-[#EAEAEA] dark:border-[#222222] bg-[#FFFFFF] dark:bg-[#0A0A0A] px-3 py-1.5 text-xs font-medium text-[#171717] dark:text-[#EDEDED] hover:border-[#999999] dark:hover:border-[#444444] transition-colors"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            <span>{isDark ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
