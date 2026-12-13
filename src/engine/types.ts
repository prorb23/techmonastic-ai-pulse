export type MonasticTrackId =
  | 'multivendorx-fraud-ai'
  | 'dualcube-moodle-tutor'
  | 'woo-catalog-intent-ai';

export type ReviewStatus = 'pending' | 'approved' | 'flagged';

export interface AgentConfigLevers {
  embeddingThreshold: number; // 0.60 to 0.95
  guardrailStrictness: number; // 1 to 10
  memoryTurns: number; // 2 to 12
  streamingEdgeEnabled: boolean;
  humanEscalationEnabled: boolean;
}

export interface AgentEvalScenario {
  id: string;
  pluginHook: string;
  userPrompt: string;
  agentOutputJson: string;
  expectedSchemaMatch: string;
  confidenceScore: number;
  defaultStatus: ReviewStatus;
}

export interface MonasticAiTrack {
  id: MonasticTrackId;
  name: string;
  shortLabel: string;
  stackBadge: string;
  description: string;
  basePrecisionPct: number;
  baseTtftMs: number;
  baseFalsePositivePct: number;
  baseUpliftPct: number;
  monthlyRequests: number;
  defaultLevers: AgentConfigLevers;
  scenarios: AgentEvalScenario[];
}

export interface PipelineStagePoint {
  stage: string;
  precisionPct: number;
  latencyMs: number;
}

export interface MonasticEvalSummary {
  agentPrecisionPct: number;
  falsePositivePct: number;
  ttftLatencyMs: number;
  conversionUpliftPct: number;
  autoHandledRequestsPerMo: number;
  scenarioPassRatePct: number;
  stages: PipelineStagePoint[];
}
