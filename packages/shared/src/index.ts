export const APPLICATION_STATUSES = [
  'applied',
  'interview',
  'offer',
  'rejected',
  'withdrawn',
] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];

export interface Vacancy {
  id: string;
  title: string;
  company: string;
  description: string;
  url: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  vacancyId: string;
  status: ApplicationStatus;
  appliedAt: string;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export const SKILL_LEVELS = ['basic', 'working', 'strong'] as const;

export type SkillLevel = (typeof SKILL_LEVELS)[number];

export interface Skill {
  id: string;
  name: string;
  slug: string;
  years: number | null;
  level: SkillLevel | null;
  confirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VacancyRequirement {
  id: string;
  vacancyId: string;
  name: string;
  slug: string;
  /** True when a confirmed skill with the same slug exists in the profile. */
  matched: boolean;
  createdAt: string;
}

export const SUGGESTION_SOURCES = ['gemini', 'anthropic', 'dictionary'] as const;
export type SuggestionSource = (typeof SUGGESTION_SOURCES)[number];

/** Requirements proposed from a vacancy description; not saved until the user confirms. */
export interface RequirementSuggestion {
  names: string[];
  source: SuggestionSource;
}

export const PROFILE_FACT_KINDS = ['experience', 'education', 'language', 'other'] as const;

export type ProfileFactKind = (typeof PROFILE_FACT_KINDS)[number];

/** A statement about the user. Only confirmed ones may ground a vacancy analysis. */
export interface ProfileFact {
  id: string;
  kind: ProfileFactKind;
  title: string;
  details: string | null;
  confirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export const ANALYSIS_VERDICTS = ['strong', 'partial', 'weak'] as const;

export type AnalysisVerdict = (typeof ANALYSIS_VERDICTS)[number];

/** `rules` is the non-LLM analysis: confirmed skills matched to requirements by name. */
export type AnalysisProvider = 'gemini' | 'anthropic' | 'rules';

/** The confirmed profile entry a requirement is covered by. */
export interface AnalysisEvidence {
  type: 'skill' | 'fact';
  id: string;
  label: string;
}

export interface AnalysisRequirementResult {
  requirement: string;
  covered: boolean;
  /** Always set when covered, always null when not: no claim without a confirmed entry. */
  evidence: AnalysisEvidence | null;
  note: string;
}

export interface Analysis {
  id: string;
  vacancyId: string;
  provider: AnalysisProvider;
  verdict: AnalysisVerdict;
  summary: string;
  requirements: AnalysisRequirementResult[];
  gaps: string[];
  highlights: string[];
  createdAt: string;
}

/** One sentence-level claim of a cover letter, with the confirmed entries that back it. */
export interface CoverLetterClaim {
  text: string;
  evidence: AnalysisEvidence[];
}

/** A drafted cover letter. `gaps` are copied from the analysis, never produced by the model. */
export interface CoverLetter {
  id: string;
  vacancyId: string;
  analysisId: string | null;
  provider: 'gemini' | 'anthropic';
  /** Full letter, plain text, no citations. */
  text: string;
  claims: CoverLetterClaim[];
  gaps: string[];
  createdAt: string;
}

export const JOB_KINDS = ['extract-requirements', 'analyze-fit', 'draft-cover-letter'] as const;
export type JobKind = (typeof JOB_KINDS)[number];

export const JOB_STATUSES = ['queued', 'running', 'done', 'failed'] as const;
export type JobStatus = (typeof JOB_STATUSES)[number];

/** Why a job failed, so the client can show a friendly message. */
export type JobErrorCode = 'quota' | 'no-provider' | 'bad-request' | 'not-found' | 'failed';

/** A background AI task. `result` is the created record (or the suggestion for extraction). */
export interface Job {
  id: string;
  kind: JobKind;
  vacancyId: string;
  status: JobStatus;
  result: unknown;
  error: string | null;
  errorCode: JobErrorCode | null;
  createdAt: string;
  startedAt: string | null;
  finishedAt: string | null;
}
