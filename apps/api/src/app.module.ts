import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { ThrottlerModule } from '@nestjs/throttler';
import { join } from 'path';

// Core modules
import { DatabaseModule } from './core/database/database.module';
import { AuthModule } from './core/auth/auth.module';
import { TenantModule } from './core/tenant/tenant.module';
import { ModuleRegistryModule } from './core/module-registry/module-registry.module';
import { PageBuilderModule } from './core/page-builder/page-builder.module';
import { SubscriptionModule } from './core/subscription/subscription.module';

// Business modules
import { FinanceModule } from './modules/finance/finance.module';
import { ProcurementModule } from './modules/procurement/procurement.module';
import { InventoryModule } from './modules/inventory/inventory.module';
import { ManufacturingModule } from './modules/manufacturing/manufacturing.module';
import { SalesModule } from './modules/sales/sales.module';
import { CrmModule } from './modules/crm/crm.module';
import { HrmModule } from './modules/hrm/hrm.module';
import { ProjectModule } from './modules/project/project.module';
import { AssetModule } from './modules/asset/asset.module';
import { EcommerceModule } from './modules/ecommerce/ecommerce.module';
import { ScmModule } from './modules/scm/scm.module';
import { BiModule } from './modules/bi/bi.module';
import { ComplianceModule } from './modules/compliance/compliance.module';
import { IntegrationModule } from './modules/integration/integration.module';

@Module({
  imports: [
    // Configuration
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // GraphQL
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: join(process.cwd(), 'src/schema.gql'),
      sortSchema: true,
      playground: true,
      context: ({ req }) => ({ req }),
    }),

    // Rate limiting
    ThrottlerModule.forRoot([
      {
        ttl: 60000, // 1 minute
        limit: 100, // 100 requests
      },
    ]),

    // Core modules
    DatabaseModule,
    AuthModule,
    TenantModule,
    ModuleRegistryModule,
    PageBuilderModule,
    SubscriptionModule,

    // Business modules (all available, activated per tenant)
    FinanceModule,
    ProcurementModule,
    InventoryModule,
    ManufacturingModule,
    SalesModule,
    CrmModule,
    HrmModule,
    ProjectModule,
    AssetModule,
    EcommerceModule,
    ScmModule,
    BiModule,
    ComplianceModule,
    IntegrationModule,
  ],
})
export class AppModule {}
