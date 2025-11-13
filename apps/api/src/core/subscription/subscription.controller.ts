import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { SubscriptionService } from './subscription.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';

@ApiTags('subscriptions')
@Controller('subscriptions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class SubscriptionController {
  constructor(private readonly subscriptionService: SubscriptionService) {}

  @Get('current')
  async getCurrentSubscription(@CurrentUser('tenantId') tenantId: string) {
    return this.subscriptionService.getCurrentSubscription(tenantId);
  }

  @Get('pricing')
  async calculatePrice(@CurrentUser('tenantId') tenantId: string) {
    return this.subscriptionService.calculatePrice(tenantId);
  }

  @Post('update')
  @UseGuards(RolesGuard)
  @Roles('admin')
  async updateSubscription(
    @CurrentUser('tenantId') tenantId: string,
    @Body() body: { plan: string; billingCycle: string },
  ) {
    return this.subscriptionService.updateSubscription(
      tenantId,
      body.plan,
      body.billingCycle,
    );
  }
}
