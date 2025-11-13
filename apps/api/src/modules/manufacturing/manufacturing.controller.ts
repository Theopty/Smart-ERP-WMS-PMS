import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ManufacturingService } from './manufacturing.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('manufacturing')
@Controller('manufacturing')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ManufacturingController {
  constructor(private readonly manufacturingService: ManufacturingService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'manufacturing', status: 'active', message: 'Module is ready for implementation' };
  }
}
