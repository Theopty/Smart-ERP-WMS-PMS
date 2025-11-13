import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { BiService } from './bi.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('bi')
@Controller('bi')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class BiController {
  constructor(private readonly biService: BiService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'bi', status: 'active', message: 'Module is ready for implementation' };
  }
}
