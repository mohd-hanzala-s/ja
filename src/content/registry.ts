import type { ReactNode } from 'react';
import type { LearningStep } from '../components/learning/LearningModule';
import { renderFundamentalsStep } from './fundamentals';
import { renderDiscoveryStep } from './discovery';
import { renderAuditStep } from './current-state-audit';
import { renderOrganizationDesignStep } from './organization-design';
import { renderJobArchitectureStep } from './job-architecture';
import { renderJobEvaluationStep } from './job-evaluation';
import { renderCareerArchitectureStep } from './career-architecture';
import { renderCompetenciesStep } from './competencies';
import { renderSkillsStep } from './skills';
import { renderRoleMappingStep } from './role-mapping';
import { renderCapabilityStep } from './capability';
import { renderCapabilityGapsStep } from './capability-gaps';
import { renderLearningAcademyStep } from './learning';
import { renderPerformanceStep } from './performance';
import { renderTalentStep } from './talent';
import { renderSuccessionStep } from './succession';
import { renderWorkforceStep } from './workforce-planning';
import { renderMobilityStep } from './mobility';
import { renderEmployeeExperienceStep } from './employee-experience';
import { renderGovernanceStep } from './governance';
import { renderAnalyticsStep } from './analytics';
import { renderAiStep } from './ai';
import { renderCaseSimulationStep } from './case-simulation';
import { renderToolkitStep } from './toolkit';
import { renderCapstoneStep } from './capstone';

export type StageRenderer = (step: LearningStep) => ReactNode;

// Maps a curriculum stage id to the function that renders its six-phase content.
// Every stage in data/stages.ts has a renderer here; the placeholder fallback in
// StagePage/LearningModule is defensive only.
export const STAGE_RENDERERS: Record<string, StageRenderer> = {
  fundamentals: renderFundamentalsStep,
  discovery: renderDiscoveryStep,
  'current-state-audit': renderAuditStep,
  'organization-design': renderOrganizationDesignStep,
  'job-architecture': renderJobArchitectureStep,
  'job-evaluation': renderJobEvaluationStep,
  'career-architecture': renderCareerArchitectureStep,
  competencies: renderCompetenciesStep,
  skills: renderSkillsStep,
  'role-mapping': renderRoleMappingStep,
  capability: renderCapabilityStep,
  'capability-gaps': renderCapabilityGapsStep,
  'learning-academy': renderLearningAcademyStep,
  performance: renderPerformanceStep,
  talent: renderTalentStep,
  succession: renderSuccessionStep,
  'workforce-planning': renderWorkforceStep,
  mobility: renderMobilityStep,
  'employee-experience': renderEmployeeExperienceStep,
  governance: renderGovernanceStep,
  analytics: renderAnalyticsStep,
  ai: renderAiStep,
  'case-simulation': renderCaseSimulationStep,
  toolkit: renderToolkitStep,
  capstone: renderCapstoneStep,
};
