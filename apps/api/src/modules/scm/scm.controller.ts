import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ScmService } from './scm.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('scm')
@Controller('scm')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ScmController {
  constructor(private readonly scmService: ScmService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'scm', status: 'active', message: 'Module is ready for implementation' };
  }
}
