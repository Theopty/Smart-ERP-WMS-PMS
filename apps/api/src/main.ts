import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { TransformInterceptor } from './common/interceptors/transform.interceptor';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose'],
  });

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3001);
  const apiPrefix = configService.get<string>('API_PREFIX', 'api');

  // Enable CORS
  app.enableCors({
    origin: configService.get<string>('CORS_ORIGIN', 'http://localhost:3000'),
    credentials: true,
  });

  // Global prefix
  app.setGlobalPrefix(apiPrefix);

  // API Versioning
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global filters
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global interceptors
  app.useGlobalInterceptors(
    new LoggingInterceptor(),
    new TransformInterceptor(),
  );

  // Swagger documentation
  const config = new DocumentBuilder()
    .setTitle('Smart ERP/WMS/PMS API')
    .setDescription(
      'Comprehensive ERP system with dynamic modules and customization',
    )
    .setVersion('1.0')
    .addTag('auth', 'Authentication and authorization')
    .addTag('tenants', 'Multi-tenancy management')
    .addTag('modules', 'Module registry and activation')
    .addTag('finance', 'Finance & Accounting')
    .addTag('procurement', 'Procurement & Supply Management')
    .addTag('inventory', 'Inventory & Warehouse Management')
    .addTag('manufacturing', 'Manufacturing (MRP/MES)')
    .addTag('sales', 'Sales & Distribution')
    .addTag('crm', 'Customer Relationship Management')
    .addTag('hrm', 'Human Resources Management')
    .addTag('projects', 'Project & Task Management')
    .addTag('assets', 'Asset & Maintenance Management')
    .addTag('ecommerce', 'E-Commerce & POS')
    .addTag('scm', 'Supply Chain Management')
    .addTag('bi', 'Business Intelligence & Analytics')
    .addTag('compliance', 'Governance, Security & Compliance')
    .addTag('integration', 'Integration Layer')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${apiPrefix}/docs`, app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  await app.listen(port);

  console.log(`
    🚀 ERP System API is running!

    📝 API Documentation: http://localhost:${port}/${apiPrefix}/docs
    🔌 GraphQL Playground: http://localhost:${port}/graphql
    🌐 REST API: http://localhost:${port}/${apiPrefix}

    Environment: ${configService.get<string>('NODE_ENV', 'development')}
  `);
}

bootstrap();
