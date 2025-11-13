import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service';

@Injectable()
export class PageBuilderService {
  constructor(private prisma: PrismaService) {}

  async getPageConfiguration(tenantId: string, pageId: string, userId?: string) {
    // First try to get user-specific config
    if (userId) {
      const userConfig = await this.prisma.pageConfiguration.findUnique({
        where: {
          tenantId_pageId_userId: {
            tenantId,
            pageId,
            userId,
          },
        },
        include: { page: true },
      });

      if (userConfig) return userConfig;
    }

    // Fall back to tenant default config
    const tenantConfig = await this.prisma.pageConfiguration.findFirst({
      where: {
        tenantId,
        pageId,
        userId: null,
        isDefault: true,
      },
      include: { page: true },
    });

    if (tenantConfig) return tenantConfig;

    // Fall back to page definition defaults
    const pageDefinition = await this.prisma.pageDefinition.findUnique({
      where: { id: pageId },
    });

    return pageDefinition;
  }

  async savePageConfiguration(
    tenantId: string,
    pageId: string,
    userId: string | null,
    configuration: any,
  ) {
    return this.prisma.pageConfiguration.upsert({
      where: {
        tenantId_pageId_userId: {
          tenantId,
          pageId,
          userId: userId || undefined,
        },
      },
      create: {
        tenantId,
        pageId,
        userId,
        ...configuration,
      },
      update: configuration,
    });
  }

  async getFormConfiguration(tenantId: string, moduleName: string, formName: string) {
    return this.prisma.formConfiguration.findUnique({
      where: {
        tenantId_moduleName_formName: {
          tenantId,
          moduleName,
          formName,
        },
      },
    });
  }

  async saveFormConfiguration(
    tenantId: string,
    moduleName: string,
    formName: string,
    configuration: any,
  ) {
    return this.prisma.formConfiguration.upsert({
      where: {
        tenantId_moduleName_formName: {
          tenantId,
          moduleName,
          formName,
        },
      },
      create: {
        tenantId,
        moduleName,
        formName,
        ...configuration,
      },
      update: configuration,
    });
  }
}
