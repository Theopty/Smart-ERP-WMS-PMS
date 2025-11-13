import { Controller, Get, Put, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { TenantService } from './tenant.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('tenants')
@Controller('tenants')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TenantController {
  constructor(private readonly tenantService: TenantService) {}

  @Get('me')
  async getCurrentTenant(@CurrentUser('tenantId') tenantId: string) {
    return this.tenantService.findById(tenantId);
  }

  @Put('me')
  async updateCurrentTenant(
    @CurrentUser('tenantId') tenantId: string,
    @Body() data: any,
  ) {
    return this.tenantService.update(tenantId, data);
  }

  @Get('me/modules')
  async getActiveModules(@CurrentUser('tenantId') tenantId: string) {
    return this.tenantService.getActiveModules(tenantId);
  }
}
