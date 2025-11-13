import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { EcommerceService } from './ecommerce.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('ecommerce')
@Controller('ecommerce')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class EcommerceController {
  constructor(private readonly ecommerceService: EcommerceService) {}

  @Get('health')
  async healthCheck() {
    return { module: 'ecommerce', status: 'active', message: 'Module is ready for implementation' };
  }
}
