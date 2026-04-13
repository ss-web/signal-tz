import { IsIn } from 'class-validator';

export const scenarioTypes = [
  'system_error',
  'log_spam',
  'cpu_burn',
  'db_write',
] as const;

export type ScenarioType = (typeof scenarioTypes)[number];

export class RunScenarioDto {
  @IsIn(scenarioTypes)
  type!: ScenarioType;
}
