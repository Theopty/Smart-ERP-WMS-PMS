import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';
import { Decimal } from '@prisma/client/runtime/library';

@Injectable()
export class SubscriptionService {
  constructor(private prisma: PrismaService) {}

  async getCurrentSubscription(tenantId: string) {
    return this.prisma.subscription.findFirst({
      where: { tenantId, status: { in: ['ACTIVE', 'TRIAL'] } },
      orderBy: { createdAt: 'desc' },
      include: { invoices: { orderBy: { createdAt: 'desc' }, take: 5 } },
    });
  }

  async calculatePrice(tenantId: string) {
    const modules = await this.prisma.moduleActivation.findMany({
      where: { tenantId, isActive: true },
      include: { module: true },
    });

    let totalPrice = new Decimal(0);

    for (const activation of modules) {
      // Base module price
      totalPrice = totalPrice.add(activation.module.basePrice);

      // Add-on features price
      const activeFeatures = activation.activeFeatures as string[];
      if (activeFeatures && activeFeatures.length > 0) {
        const addOnPrice = activation.module.addOnPrice.mul(
          activeFeatures.length,
        );
        totalPrice = totalPrice.add(addOnPrice);
      }
    }

    return {
      totalPrice: totalPrice.toNumber(),
      breakdown: modules.map((activation) => {
        const activeFeatures = activation.activeFeatures as string[];
        const featureCount = activeFeatures?.length || 0;
        const moduleTotal = activation.module.basePrice.add(
          activation.module.addOnPrice.mul(featureCount),
        );

        return {
          module: activation.module.name,
          basePrice: activation.module.basePrice.toNumber(),
          addOns: featureCount,
          addOnPrice: activation.module.addOnPrice.toNumber(),
          total: moduleTotal.toNumber(),
        };
      }),
    };
  }

  async updateSubscription(tenantId: string, plan: string, billingCycle: string) {
    const pricing = await this.calculatePrice(tenantId);

    const currentPeriodStart = new Date();
    const currentPeriodEnd = new Date();

    if (billingCycle === 'ANNUAL') {
      currentPeriodEnd.setFullYear(currentPeriodEnd.getFullYear() + 1);
    } else {
      currentPeriodEnd.setMonth(currentPeriodEnd.getMonth() + 1);
    }

    return this.prisma.subscription.create({
      data: {
        tenantId,
        plan,
        status: 'ACTIVE',
        billingCycle: billingCycle as any,
        currentPeriodStart,
        currentPeriodEnd,
        totalPrice: pricing.totalPrice,
        currency: 'USD',
      },
    });
  }
}
