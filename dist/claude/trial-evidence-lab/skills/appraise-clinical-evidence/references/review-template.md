# Study review template

This file reproduces the output of the original `study_review_template` tool (source: `review-template.ts`, plugin version 1.0.1) as JSON. Copy the structure into the working notes, complete it separately for each outcome, time horizon, comparator, and claim, and delete nothing. A template does not judge a paper; the reviewer does.

```json
{
  "instructions": "Complete separately for each outcome, time horizon, comparator, and claim. Missing reporting is not proof of defective conduct. Never sum domains into an official quality score.",
  "question": {
    "population": "",
    "intervention": "",
    "claim": "",
    "outcome": "",
    "timeHorizon": "",
    "estimand": {
      "population": "",
      "treatmentConditions": "",
      "variable": "",
      "intercurrentEvents": "",
      "summaryMeasure": ""
    }
  },
  "comparisons": [
    {
      "comparator": "baseline",
      "status": "unreported; choose available / confirmed absent / unreported / inapplicable",
      "reason": "",
      "withinArmChange": "",
      "betweenArmEffect": "",
      "uncertainty": "",
      "causalLimit": ""
    },
    {
      "comparator": "placebo",
      "status": "unreported; choose available / confirmed absent / unreported / inapplicable",
      "reason": "",
      "withinArmChange": "",
      "betweenArmEffect": "",
      "uncertainty": "",
      "causalLimit": ""
    },
    {
      "comparator": "sham",
      "status": "unreported; choose available / confirmed absent / unreported / inapplicable",
      "reason": "",
      "withinArmChange": "",
      "betweenArmEffect": "",
      "uncertainty": "",
      "causalLimit": ""
    },
    {
      "comparator": "active comparator / usual care",
      "status": "unreported; choose available / confirmed absent / unreported / inapplicable",
      "reason": "",
      "withinArmChange": "",
      "betweenArmEffect": "",
      "uncertainty": "",
      "causalLimit": ""
    }
  ],
  "domains": [
    {
      "domain": "allocation and concealment",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "comparator credibility",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "masking and expectancy",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "outcome measurement",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "missingness and intercurrent events",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "analysis and multiplicity",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "precision and clinical importance",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "harms and follow-up",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "applicability",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    },
    {
      "domain": "registration and reporting",
      "evidenceLocator": "",
      "judgment": "unassessable",
      "flaw": "",
      "mechanism": "",
      "direction": "unknown until justified",
      "impactOnClaim": "",
      "repair": "",
      "residualUncertainty": ""
    }
  ],
  "statisticalAudit": {
    "dataAvailable": "",
    "reportedVsRecomputed": "",
    "absoluteEffect": "",
    "relativeEffect": "",
    "naturalFrequencies": "",
    "interval": "",
    "sensitivityAnalyses": [],
    "uncomputable": []
  },
  "framingAudit": [],
  "overall": {
    "label": "unassessable",
    "allowedLabels": [
      "optimal for this question",
      "acceptable with limitations",
      "inadequate for this claim",
      "unassessable"
    ],
    "reason": "",
    "whatRemainsUseful": "",
    "whatWouldChangeJudgment": ""
  }
}
```
