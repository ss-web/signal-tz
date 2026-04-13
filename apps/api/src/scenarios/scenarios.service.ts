import { Injectable, Logger } from '@nestjs/common';
import { ScenarioRun, ScenarioStatus, ScenarioType } from '.prisma/client';

import { MetricsService } from '../metrics/metrics.service';
import { PrismaService } from '../prisma/prisma.service';
import { Sentry } from '../sentry';

@Injectable()
export class ScenariosService {
  private readonly logger = new Logger(ScenariosService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly metrics: MetricsService,
  ) {}

  async run(type: ScenarioType): Promise<ScenarioRun> {
    const startedAt = Date.now();

    try {
      switch (type) {
        case 'system_error': {
          // Captured downstream (Sentry integration); we still persist the run.
          throw new Error('Synthetic system_error from Signal Lab');
        }
        case 'log_spam': {
          for (let i = 0; i < 25; i++) {
            this.logger.log({ scenarioType: type, n: i, msg: 'spam' });
          }
          break;
        }
        case 'cpu_burn': {
          const until = Date.now() + 250;
          // Busy loop to create CPU work (small but observable).
          // eslint-disable-next-line no-empty
          while (Date.now() < until) {}
          break;
        }
        case 'db_write': {
          await this.prisma.scenarioRun.create({
            data: {
              type,
              status: ScenarioStatus.ok,
              message: 'db_write warmup record',
            },
          });
          break;
        }
        default: {
          throw new Error('Unsupported scenario type');
        }
      }

      const durationMs = Date.now() - startedAt;
      this.metrics.recordScenarioRun({ type, status: 'ok', durationMs });
      return await this.prisma.scenarioRun.create({
        data: {
          type,
          status: ScenarioStatus.ok,
          message: `ok (${durationMs}ms)`,
        },
      });
    } catch (err) {
      const durationMs = Date.now() - startedAt;
      const message =
        err instanceof Error ? err.message : `Unknown error: ${String(err)}`;

      this.logger.error(
        { scenarioType: type, durationMs, err: message },
        'scenario failed',
      );

      if (err instanceof Error) {
        Sentry.captureException(err, { tags: { scenarioType: type } });
      }
      this.metrics.recordScenarioRun({ type, status: 'error', durationMs });
      return await this.prisma.scenarioRun.create({
        data: {
          type,
          status: ScenarioStatus.error,
          message,
        },
      });
    }
  }

  async getRecentRuns(limit = 20) {
    return await this.prisma.scenarioRun.findMany({
      take: limit,
      orderBy: { createdAt: 'desc' },
    });
  }
}
