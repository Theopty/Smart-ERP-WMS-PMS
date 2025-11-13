import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ProcurementService } from './procurement.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('procurement')
@Controller('procurement')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ProcurementController {
  constructor(private readonly procurementService: ProcurementService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'procurement', status: 'active', message: 'Module is ready for implementation' };
  }
}
