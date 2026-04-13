import { Body, Controller, Get, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ScenarioType } from '.prisma/client';

import { RunScenarioDto } from './dto/run-scenario.dto';
import { ScenariosService } from './scenarios.service';

@ApiTags('scenarios')
@Controller('api/scenarios')
export class ScenariosController {
  constructor(private readonly scenarios: ScenariosService) {}

  @Post()
  async runScenario(@Body() dto: RunScenarioDto) {
    const run = await this.scenarios.run(dto.type as ScenarioType);
    return { run };
  }

  @Get('runs')
  async getRuns() {
    const runs = await this.scenarios.getRecentRuns();
    return { runs };
  }
}
