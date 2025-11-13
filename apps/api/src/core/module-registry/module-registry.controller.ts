import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ModuleRegistryService } from './module-registry.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';

@ApiTags('modules')
@Controller('modules')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ModuleRegistryController {
  constructor(private readonly moduleService: ModuleRegistryService) {}

  @Get()
  async getAllModules() {
    return this.moduleService.getAllModules();
  }

  @Get(':id')
  async getModule(@Param('id') id: string) {
    return this.moduleService.getModule(id);
  }

  @Post('activate')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async activateModule(
    @CurrentUser('tenantId') tenantId: string,
    @Body() body: { moduleId: string; features: string[] },
  ) {
    return this.moduleService.activateModule(
      tenantId,
      body.moduleId,
      body.features,
    );
  }

  @Delete('deactivate/:moduleId')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async deactivateModule(
    @CurrentUser('tenantId') tenantId: string,
    @Param('moduleId') moduleId: string,
  ) {
    return this.moduleService.deactivateModule(tenantId, moduleId);
  }

  @Get('tenant/active')
  async getTenantModules(@CurrentUser('tenantId') tenantId: string) {
    return this.moduleService.getTenantModules(tenantId);
  }
}
