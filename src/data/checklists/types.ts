export type RiskLevel = 'low' | 'medium' | 'high';

export interface ChecklistOption {
  label: string;
  value: string | number;
  points?: number;
}

export interface ChecklistQuestion {
  id: string;
  text: string;
  hint?: string;
  type: 'yes-no' | 'checkbox' | 'single-choice';
  pointsYes?: number;
  pointsNo?: number;
  specialNotice?: string;
  options?: ChecklistOption[];
}

export interface ChecklistGroup {
  id: string;
  shortName: string;
  title: string;
  subtitle?: string;
  items: ChecklistQuestion[];
}

export interface ContextOption {
  id: string;
  label: string;
  flag?: string;
  exclusive?: boolean;
}

export interface ContextSection {
  id: string;
  title: string;
  options: ContextOption[];
}

export interface ExtraField {
  id: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
}

export interface EvaluationOutput {
  riskLevel: RiskLevel;
  riskTitle: string;
  statsText?: string;
  summaryText: string;
  adviceText: string;
  reassuranceNote?: string;
  customPrepSteps?: Array<{ title: string; body: string }>;
  score: number;
  alertBox?: {
    title: string;
    body: string;
  };
  breakdown?: Array<{
    label: string;
    count: number;
    total: number;
  }>;
}

export interface ChecklistDefinition {
  id: string;
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  submitLabel: string;
  resultHeading: string;
  requireAllQuestions?: boolean;
  groups: ChecklistGroup[];
  contextSections?: ContextSection[];
  extraFields?: ExtraField[];
  extraFieldsTitle?: string;
  extraFieldsSubtitle?: string;
  preparationSteps?: Array<{ title: string; body: string }>;
  showBookingCta?: boolean;
  disclaimerDetail: string;
  evaluate: (params: {
    answers: Record<string, string | number | boolean>;
    contextSelections: Record<string, string[]>;
    contextFlags: Set<string>;
  }) => EvaluationOutput;
}
