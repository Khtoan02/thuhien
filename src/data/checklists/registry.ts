import { allergyChecklist } from './di-ung';
import { nutritionChecklist } from './dinh-duong';
import { ironChecklist } from './thieu-sat';
import { ChecklistDefinition } from './types';

export const CHECKLIST_REGISTRY: Record<string, ChecklistDefinition> = {
  'danh-gia-di-ung': allergyChecklist,
  'danh-gia-thieu-sat': ironChecklist,
  'danh-gia-dinh-duong': nutritionChecklist,
};
