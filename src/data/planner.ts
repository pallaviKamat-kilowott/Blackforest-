/** Project planner: option lists, scoring map and labels. Hand-off keys feed /contact/?scope=&project_type=&stage= */

export const plannerSection = {
  eyebrow: 'Project planner',
  heading: 'Start with the project. Not the catalog.',
  lede: 'Three quick answers. A live shortlist of the systems and services that fit, ready to send to a specialist.',
};

export const plannerSteps = [
  { key: 'type', name: 'p_type', input: 'radio', progress: 'Project type', title: 'What are you building?', hint: 'Pick one', options: [
    ['datacenter', 'Data center'], ['commercial', 'Commercial or office'], ['healthcare', 'Healthcare or institutional'], ['industrial', 'Industrial or warehouse'] ] },
  { key: 'stage', name: 'p_stage', input: 'radio', progress: 'Stage', title: 'Where is the project now?', hint: 'Pick one', options: [
    ['precon', 'Design or pre-con'], ['procure', 'Bidding'], ['build', 'Under construction'], ['day2', 'Operating facility'] ] },
  { key: 'need', name: 'p_need', input: 'checkbox', progress: 'Needs', title: 'What do you need?', hint: 'Pick any that apply', options: [
    ['exterior', 'Exterior and facade'], ['envelope', 'Envelope and barriers'], ['interior', 'Interior finishes'], ['technology', 'Tech interiors'], ['equipment', 'Jobsite equipment'], ['prefab', 'Prefab or modular'] ] },
] as const;

/** Text sent to the Contact form, matched there against <option> text. */
export const stageLabels: Record<string, string> = {
  precon: 'Design or pre-construction', procure: 'Bidding or procurement', build: 'Under construction', day2: 'Operating facility (Day 2)',
};
export const typeLabels: Record<string, string> = {
  datacenter: 'Data center, new build', commercial: 'Commercial or office', healthcare: 'Healthcare or institutional', industrial: 'Industrial or warehouse',
};

export interface PlannerRule { name: string; kind: 'group' | 'service'; need: string[]; stage: string[]; type: string[] }
export const plannerRules: Record<string, PlannerRule> = {
  'adaptive-technology-interiors': { name: 'Adaptive Technology Interior Solutions', kind: 'group', need: ['technology'], stage: ['precon', 'procure', 'build', 'day2'], type: ['datacenter', 'commercial', 'healthcare'] },
  'data-center-evolution': { name: 'Data Center Evolution', kind: 'service', need: ['technology', 'envelope', 'exterior'], stage: ['day2', 'build'], type: ['datacenter'] },
  'envelope-performance-components': { name: 'Envelope Performance Components', kind: 'group', need: ['exterior', 'envelope'], stage: ['precon', 'procure', 'build', 'day2'], type: ['datacenter', 'commercial', 'industrial', 'healthcare'] },
  'exterior-architectural-systems': { name: 'Exterior Architectural Systems', kind: 'group', need: ['exterior'], stage: ['precon', 'procure', 'build'], type: ['datacenter', 'commercial', 'industrial', 'healthcare'] },
  'high-end-interior-finishes': { name: 'High-End Interior Architectural Finishes', kind: 'group', need: ['interior'], stage: ['precon', 'procure', 'build'], type: ['commercial', 'healthcare', 'datacenter'] },
  'operational-construction-support': { name: 'Operational Construction Support', kind: 'service', need: ['equipment'], stage: ['build'], type: ['datacenter', 'commercial', 'industrial', 'healthcare'] },
  'prefabricated-modular-solutions': { name: 'Prefabricated & Modular Solutions', kind: 'service', need: ['prefab'], stage: ['precon', 'procure'], type: ['datacenter', 'healthcare', 'commercial'] },
};
