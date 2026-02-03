export enum CalculationType {
  VELOCITY = 'VELOCITY',
  ACCELERATION = 'ACCELERATION',
  FRICTION = 'FRICTION',
  KINETIC_ENERGY = 'KINETIC_ENERGY',
  MOMENTUM = 'MOMENTUM',
}

export interface InputField {
  id: string;
  label: string;
  unit: string;
  placeholder: string;
  defaultValue: number;
  min: number;
  max: number;
  step: number;
}

export interface Preset {
  label: string;
  emoji: string;
  description: string;
  values: Record<string, number>;
}

export interface PhysicsModule {
  id: CalculationType;
  title: string;
  category: string; // New: Cinemática, Dinâmica, etc.
  description: string;
  formulaDisplay: string;
  renderDynamicFormula: (inputs: Record<string, number>) => string; // New: Dynamic visualization
  inputs: InputField[];
  color: string;
  iconName: string;
  explanation: string;
  presets: Preset[]; // New: Real world examples
}

export interface CalculationResult {
  value: number;
  unit: string;
  steps: string[];
}