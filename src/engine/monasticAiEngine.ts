import type {
  AgentConfigLevers,
  MonasticAiTrack,
  MonasticEvalSummary,
  PipelineStagePoint,
  ReviewStatus,
} from './types';

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

/**
 * Computes deterministic AI agent precision, false-positive rate, TTFT latency,
 * and commercial/learning uplift for a TechMonastic AI product track.
 */
export function evaluateMonasticAgent(
  track: MonasticAiTrack,
  levers: AgentConfigLevers,
  statuses: Record<string, ReviewStatus>,
): MonasticEvalSummary {
  const threshold = clamp(levers.embeddingThreshold, 0.6, 0.95);
  const strictness = clamp(levers.guardrailStrictness, 1, 10);
  const memory = clamp(levers.memoryTurns, 2, 12);

  let approvedCount = 0;
  let flaggedCount = 0;
  for (const item of track.scenarios) {
    const status = statuses[item.id] ?? item.defaultStatus;
    if (status === 'approved') approvedCount += 1;
    else if (status === 'flagged') flaggedCount += 1;
  }

  const thresholdBoost = (threshold - 0.6) * 18.0;
  const guardrailBoost = strictness * 0.42;
  const memoryBoost = Math.min(memory, 8) * 0.35 - Math.max(0, memory - 8) * 0.2;
  const humanBoost = levers.humanEscalationEnabled ? 1.5 : 0;
  const reviewDelta = approvedCount * 0.65 - flaggedCount * 0.4;

  const agentPrecisionPct = roundTo(
    clamp(
      track.basePrecisionPct +
        thresholdBoost +
        guardrailBoost +
        memoryBoost +
        humanBoost +
        reviewDelta -
        3.2,
      72,
      99.1,
    ),
    1,
  );

  const falsePositivePct = roundTo(
    clamp(
      track.baseFalsePositivePct -
        (threshold - 0.6) * 7.5 -
        strictness * 0.28 -
        (levers.humanEscalationEnabled ? 1.2 : 0) +
        flaggedCount * 0.35,
      0.3,
      11.0,
    ),
    2,
  );

  const baseLatency =
    track.baseTtftMs +
    memory * 4.2 +
    strictness * 3.1 +
    (levers.humanEscalationEnabled ? 8 : 0);
  const ttftLatencyMs = Math.round(
    clamp(levers.streamingEdgeEnabled ? baseLatency * 0.68 : baseLatency, 48, 390),
  );

  const conversionUpliftPct = roundTo(
    clamp(
      track.baseUpliftPct +
        (agentPrecisionPct - 85) * 0.55 -
        falsePositivePct * 0.6 +
        (levers.streamingEdgeEnabled ? 1.8 : 0),
      8.0,
      42.0,
    ),
    1,
  );

  const autoRate = clamp((agentPrecisionPct - falsePositivePct) / 100, 0.5, 0.96);
  const autoHandledRequestsPerMo = Math.round(track.monthlyRequests * autoRate);
  const scenarioPassRatePct = roundTo(
    (approvedCount / Math.max(1, track.scenarios.length)) * 100,
    1,
  );

  const stageNames = [
    'Embed',
    'Vector RAG',
    'Policy Gate',
    'Tool Call',
    'Schema Check',
    'Final Output',
  ];

  const stages: PipelineStagePoint[] = stageNames.map((stage, idx) => {
    const progress = (idx + 1) / stageNames.length;
    const stagePrecision = roundTo(
      clamp(78 + (agentPrecisionPct - 78) * (0.35 + 0.65 * progress), 72, 99.5),
      1,
    );
    const stageLatency = Math.round((ttftLatencyMs / stageNames.length) * (0.7 + idx * 0.14));
    return {
      stage,
      precisionPct: stagePrecision,
      latencyMs: stageLatency,
    };
  });

  return {
    agentPrecisionPct,
    falsePositivePct,
    ttftLatencyMs,
    conversionUpliftPct,
    autoHandledRequestsPerMo,
    scenarioPassRatePct,
    stages,
  };
}
