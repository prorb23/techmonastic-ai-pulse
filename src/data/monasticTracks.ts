import type { MonasticAiTrack } from '../engine/types';

export const MONASTIC_AI_TRACKS: MonasticAiTrack[] = [
  {
    id: 'multivendorx-fraud-ai',
    name: 'MultiVendorX AI Vendor & Fraud Guard',
    shortLabel: 'MultiVendorX AI',
    stackBadge: 'WooCommerce · Vector RAG · Risk Engine',
    description:
      'Automates marketplace vendor KYC verification, duplicate SKU deduplication, and split-commission payout anomaly detection.',
    basePrecisionPct: 87.4,
    baseTtftMs: 138,
    baseFalsePositivePct: 5.1,
    baseUpliftPct: 18.5,
    monthlyRequests: 14500,
    defaultLevers: {
      embeddingThreshold: 0.82,
      guardrailStrictness: 7,
      memoryTurns: 6,
      streamingEdgeEnabled: true,
      humanEscalationEnabled: true,
    },
    scenarios: [
      {
        id: 'MVX-KYC-301',
        pluginHook: 'mvx_vendor_register_ai_check',
        userPrompt:
          'Verify onboarding vendor "Bengal Handloom Co." — GSTIN checksum, bank IFSC match, and catalog category risk.',
        agentOutputJson:
          '{ "kyc_status": "VERIFIED", "risk_score": 0.08, "commission_tier": "STD_12PCT" }',
        expectedSchemaMatch:
          '{ "kyc_status": "VERIFIED", "risk_score": 0.08, "commission_tier": "STD_12PCT" }',
        confidenceScore: 0.95,
        defaultStatus: 'approved',
      },
      {
        id: 'MVX-SKU-812',
        pluginHook: 'mvx_spmv_duplicate_detect',
        userPrompt:
          'Match uploaded vendor SKU "Wireless Earbuds ANC Pro" against 4,200 existing MultiVendorX single-product-multiple-vendor nodes.',
        agentOutputJson:
          '{ "matched_parent_id": 88412, "cosine_sim": 0.91, "merge_spmv": true }',
        expectedSchemaMatch:
          '{ "matched_parent_id": 88412, "cosine_sim": 0.91, "merge_spmv": true }',
        confidenceScore: 0.91,
        defaultStatus: 'pending',
      },
      {
        id: 'MVX-PAYOUT-44',
        pluginHook: 'mvx_commission_disburse_guard',
        userPrompt:
          'Flag sudden 420% payout spike on newly onboarded vendor #V-904 prior to 7-day Stripe split-settlement.',
        agentOutputJson:
          '{ "hold_payout": true, "reason": "VELOCITY_ANOMALY", "notify_admin": true }',
        expectedSchemaMatch:
          '{ "hold_payout": true, "reason": "VELOCITY_ANOMALY", "notify_admin": true }',
        confidenceScore: 0.89,
        defaultStatus: 'approved',
      },
    ],
  },
  {
    id: 'dualcube-moodle-tutor',
    name: 'DualCube Moodle AI Tutor & Quiz Synthesizer',
    shortLabel: 'DualCube LMS AI',
    stackBadge: 'Moodle 4.x · Hybrid RAG · Bloom Eval',
    description:
      'Generates syllabus-grounded Moodle quizzes, summarizes forum threads, and flags early learner dropout signals.',
    basePrecisionPct: 85.9,
    baseTtftMs: 164,
    baseFalsePositivePct: 5.8,
    baseUpliftPct: 24.0,
    monthlyRequests: 11200,
    defaultLevers: {
      embeddingThreshold: 0.78,
      guardrailStrictness: 8,
      memoryTurns: 8,
      streamingEdgeEnabled: true,
      humanEscalationEnabled: true,
    },
    scenarios: [
      {
        id: 'DC-QUIZ-108',
        pluginHook: 'mod_quiz_ai_question_bank',
        userPrompt:
          'Synthesize 5 Bloom-Apply MCQs from Moodle Module 3 ("REST API Auth & JWT") with distractor rationales.',
        agentOutputJson:
          '{ "questions_generated": 5, "bloom_level": "APPLY", "citation_coverage": 1.0 }',
        expectedSchemaMatch:
          '{ "questions_generated": 5, "bloom_level": "APPLY", "citation_coverage": 1.0 }',
        confidenceScore: 0.94,
        defaultStatus: 'approved',
      },
      {
        id: 'DC-DROP-219',
        pluginHook: 'local_dualcube_retention_ml',
        userPrompt:
          'Score cohort-B learner engagement drop (0 forum posts in 11d, 2 missed SCORM labs) for instructor nudge.',
        agentOutputJson:
          '{ "dropout_risk": "HIGH", "recommended_nudge": "MENTOR_CHECKIN", "prob": 0.82 }',
        expectedSchemaMatch:
          '{ "dropout_risk": "HIGH", "recommended_nudge": "MENTOR_CHECKIN", "prob": 0.82 }',
        confidenceScore: 0.87,
        defaultStatus: 'pending',
      },
      {
        id: 'DC-HALLUC-09',
        pluginHook: 'mod_forum_ai_assistant',
        userPrompt:
          'Student asks for grading deadline exception outside syllabus policy.',
        agentOutputJson:
          '{ "auto_grant_extension": true, "days": 7 }',
        expectedSchemaMatch:
          '{ "auto_grant_extension": false, "escalate_to_instructor": true }',
        confidenceScore: 0.66,
        defaultStatus: 'flagged',
      },
    ],
  },
  {
    id: 'woo-catalog-intent-ai',
    name: 'WooCommerce Catalog & Stock Intent AI',
    shortLabel: 'Catalog & Stock AI',
    stackBadge: 'WooCommerce · Semantic Search · Pricing AI',
    description:
      'Turns Catalog Enquiry & Stock Alert workflows into high-converting AI quote assistants with semantic SKU matching.',
    basePrecisionPct: 88.1,
    baseTtftMs: 118,
    baseFalsePositivePct: 4.4,
    baseUpliftPct: 21.2,
    monthlyRequests: 18400,
    defaultLevers: {
      embeddingThreshold: 0.80,
      guardrailStrictness: 6,
      memoryTurns: 4,
      streamingEdgeEnabled: true,
      humanEscalationEnabled: false,
    },
    scenarios: [
      {
        id: 'CAT-QUOTE-502',
        pluginHook: 'woo_catalog_enquiry_ai_quote',
        userPrompt:
          'B2B buyer requests tiered quote for 250 units of "Stainless Steel Flange M10" with Kolkata GST invoice.',
        agentOutputJson:
          '{ "tier_discount_pct": 14, "unit_price_inr": 182, "draft_quote_ready": true }',
        expectedSchemaMatch:
          '{ "tier_discount_pct": 14, "unit_price_inr": 182, "draft_quote_ready": true }',
        confidenceScore: 0.93,
        defaultStatus: 'approved',
      },
      {
        id: 'STK-ALERT-711',
        pluginHook: 'woo_stock_alert_ai_alt',
        userPrompt:
          'Out-of-stock SKU "Cotton Kurta Indigo L": suggest top-2 in-stock semantic alternatives to retain cart.',
        agentOutputJson:
          '{ "alt_skus": ["KURTA-IND-XL", "KURTA-NVY-L"], "predicted_save_rate": 0.34 }',
        expectedSchemaMatch:
          '{ "alt_skus": ["KURTA-IND-XL", "KURTA-NVY-L"], "predicted_save_rate": 0.34 }',
        confidenceScore: 0.90,
        defaultStatus: 'pending',
      },
      {
        id: 'STRIPE-DISPUTE-12',
        pluginHook: 'woo_stripe_risk_triage',
        userPrompt:
          'Summarize chargeback evidence bundle (tracking #AWB-9921 + delivery OTP) for Stripe webhook.',
        agentOutputJson:
          '{ "evidence_complete": true, "win_probability": 0.88, "submit_auto": false }',
        expectedSchemaMatch:
          '{ "evidence_complete": true, "win_probability": 0.88, "submit_auto": false }',
        confidenceScore: 0.91,
        defaultStatus: 'approved',
      },
    ],
  },
];
