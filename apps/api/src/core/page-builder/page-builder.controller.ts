import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { PageBuilderService } from './page-builder.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';

@ApiTags('page-builder')
@Controller('page-builder')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class PageBuilderController {
  constructor(private readonly pageBuilderService: PageBuilderService) {}

  @Get('pages/:pageId/configuration')
  async getPageConfiguration(
    @CurrentUser('tenantId') tenantId: string,
    @CurrentUser('id') userId: string,
    @Param('pageId') pageId: string,
    @Query('personal') personal?: boolean,
  ) {
    return this.pageBuilderService.getPageConfiguration(
      tenantId,
      pageId,
      personal ? userId : undefined,
    );
  }

  @Post('pages/:pageId/configuration')
  async savePageConfiguration(
    @CurrentUser('tenantId') tenantId: string,
    @CurrentUser('id') userId: string,
    @Param('pageId') pageId: string,
    @Body() configuration: any,
    @Query('personal') personal?: boolean,
  ) {
    return this.pageBuilderService.savePageConfiguration(
      tenantId,
      pageId,
      personal ? userId : null,
      configuration,
    );
  }

  @Get('forms/:moduleName/:formName/configuration')
  async getFormConfiguration(
    @CurrentUser('tenantId') tenantId: string,
    @Param('moduleName') moduleName: string,
    @Param('formName') formName: string,
  ) {
    return this.pageBuilderService.getFormConfiguration(
      tenantId,
      moduleName,
      formName,
    );
  }

  @Post('forms/:moduleName/:formName/configuration')
  async saveFormConfiguration(
    @CurrentUser('tenantId') tenantId: string,
    @Param('moduleName') moduleName: string,
    @Param('formName') formName: string,
    @Body() configuration: any,
  ) {
    return this.pageBuilderService.saveFormConfiguration(
      tenantId,
      moduleName,
      formName,
      configuration,
    );
  }
}
