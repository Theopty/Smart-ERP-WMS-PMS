import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { HrmService } from './hrm.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('hrm')
@Controller('hrm')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class HrmController {
  constructor(private readonly hrmService: HrmService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'hrm', status: 'active', message: 'Module is ready for implementation' };
  }
}
