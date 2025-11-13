import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class ModuleRegistryService {
  constructor(private prisma: PrismaService) {}

  async getAllModules() {
    return this.prisma.module.findMany({
      where: { isActive: true },
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
    });
  }

  async getModule(id: string) {
    return this.prisma.module.findUnique({
      where: { id },
    });
  }

  async getModuleBySlug(slug: string) {
    return this.prisma.module.findUnique({
      where: { slug },
    });
  }

  async activateModule(tenantId: string, moduleId: string, features: string[]) {
    return this.prisma.moduleActivation.upsert({
      where: {
        tenantId_moduleId: {
          tenantId,
          moduleId,
        },
      },
      create: {
        tenantId,
        moduleId,
        isActive: true,
        activeFeatures: features,
      },
      update: {
        isActive: true,
        activeFeatures: features,
        activatedAt: new Date(),
        deactivatedAt: null,
      },
    });
  }

  async deactivateModule(tenantId: string, moduleId: string) {
    return this.prisma.moduleActivation.update({
      where: {
        tenantId_moduleId: {
          tenantId,
          moduleId,
        },
      },
      data: {
        isActive: false,
        deactivatedAt: new Date(),
      },
    });
  }

  async getTenantModules(tenantId: string) {
    return this.prisma.moduleActivation.findMany({
      where: { tenantId, isActive: true },
      include: { module: true },
    });
  }
}
