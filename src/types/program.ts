export interface Exercise {
  id: string;
  number: string;
  name: string;
  volume: string;
  sets: number;
  inputLabel: string;
  defaultWeight: string;
  technique: string;
}

export interface WorkoutDay {
  id: string;
  tabLabel: string;
  shortCode: string;
  title: string;
  focus: string;
  exercises: Exercise[];
}

export interface ProtocolRule {
  code: string;
  title: string;
  body: string;
}

export interface ProgramConfig {
  programMeta: {
    code: string;
    title: string;
    subtitle: string;
    frequency: string;
    cycle: string;
    restRange: string;
  };
  days: WorkoutDay[];
  protocolRules: ProtocolRule[];
}

export type WeightsMap = Record<string, string>;
export type CompletedSetsMap = Record<string, boolean[]>;
