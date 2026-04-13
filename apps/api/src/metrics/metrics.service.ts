import { Injectable } from '@nestjs/common';
import {
  Counter,
  Histogram,
  Registry,
  collectDefaultMetrics,
} from 'prom-client';

@Injectable()
export class MetricsService {
  private readonly registry = new Registry();
  private readonly scenarioRunsTotal: Counter;
  private readonly scenarioRunDurationMs: Histogram;

  constructor() {
    collectDefaultMetrics({ register: this.registry });

    this.scenarioRunsTotal = new Counter({
      name: 'signal_lab_scenario_runs_total',
      help: 'How many scenario runs executed',
      labelNames: ['type', 'status'] as const,
      registers: [this.registry],
    });

    this.scenarioRunDurationMs = new Histogram({
      name: 'signal_lab_scenario_run_duration_ms',
      help: 'Scenario run duration in milliseconds',
      labelNames: ['type'] as const,
      buckets: [10, 25, 50, 100, 250, 500, 1000, 2500, 5000],
      registers: [this.registry],
    });
  }

  recordScenarioRun(input: {
    type: string;
    status: 'ok' | 'error';
    durationMs: number;
  }) {
    this.scenarioRunsTotal.inc({ type: input.type, status: input.status }, 1);
    this.scenarioRunDurationMs.observe({ type: input.type }, input.durationMs);
  }

  async getMetricsText() {
    return await this.registry.metrics();
  }

  getContentType() {
    return this.registry.contentType;
  }
}
