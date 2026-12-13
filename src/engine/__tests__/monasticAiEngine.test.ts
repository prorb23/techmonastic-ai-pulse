import { describe, expect, it } from 'vitest';
import { MONASTIC_AI_TRACKS } from '../../data/monasticTracks';
import { evaluateMonasticAgent } from '../monasticAiEngine';
import type { ReviewStatus } from '../types';

describe('evaluateMonasticAgent', () => {
  const track = MONASTIC_AI_TRACKS[0];

  it('produces 6 pipeline stages with increasing precision and valid KPIs', () => {
    const summary = evaluateMonasticAgent(track, track.defaultLevers, {});

    expect(summary.stages).toHaveLength(6);
    expect(summary.agentPrecisionPct).toBeGreaterThan(75);
    expect(summary.falsePositivePct).toBeGreaterThan(0);
    expect(summary.ttftLatencyMs).toBeGreaterThan(45);
    expect(summary.autoHandledRequestsPerMo).toBeGreaterThan(0);

    for (let i = 1; i < summary.stages.length; i += 1) {
      expect(summary.stages[i].precisionPct).toBeGreaterThanOrEqual(
        summary.stages[i - 1].precisionPct,
      );
    }
  });

  it('reduces TTFT latency when streaming edge inference is enabled', () => {
    const standard = evaluateMonasticAgent(
      track,
      { ...track.defaultLevers, streamingEdgeEnabled: false },
      {},
    );
    const streaming = evaluateMonasticAgent(
      track,
      { ...track.defaultLevers, streamingEdgeEnabled: true },
      {},
    );

    expect(streaming.ttftLatencyMs).toBeLessThan(standard.ttftLatencyMs);
  });

  it('updates pass rate and precision based on scenario review verdicts', () => {
    const allApproved: Record<string, ReviewStatus> = {};
    const allFlagged: Record<string, ReviewStatus> = {};
    for (const s of track.scenarios) {
      allApproved[s.id] = 'approved';
      allFlagged[s.id] = 'flagged';
    }

    const approvedSummary = evaluateMonasticAgent(track, track.defaultLevers, allApproved);
    const flaggedSummary = evaluateMonasticAgent(track, track.defaultLevers, allFlagged);

    expect(approvedSummary.scenarioPassRatePct).toBe(100);
    expect(flaggedSummary.scenarioPassRatePct).toBe(0);
    expect(approvedSummary.agentPrecisionPct).toBeGreaterThan(flaggedSummary.agentPrecisionPct);
  });
});
