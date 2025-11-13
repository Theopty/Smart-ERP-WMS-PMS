# Development Guide

This guide will help you set up and develop the Smart ERP/WMS/PMS system.

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Initial Setup](#initial-setup)
3. [Project Structure](#project-structure)
4. [Development Workflow](#development-workflow)
5. [Database Management](#database-management)
6. [Module Development](#module-development)
7. [Testing](#testing)
8. [Deployment](#deployment)

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js 18+** (with npm)
- **Docker & Docker Compose** (for local development)
- **Git**
- **PostgreSQL** (optional, Docker provides this)
- **Redis** (optional, Docker provides this)

## Initial Setup

### 1. Clone and Install

```bash
# Clone the repository
git clone <repository-url>
cd Smart-ERP-WMS-PMS

# Install dependencies
npm install
```

### 2. Environment Configuration

```bash
# Copy environment files
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env

# Edit the .env files with your configuration
```

### 3. Start Infrastructure

```bash
# Start PostgreSQL, Redis, and MinIO
npm run docker:up

# Wait for services to be healthy (about 30 seconds)
```

### 4. Database Setup

```bash
# Generate Prisma client
cd apps/api
npx prisma generate

# Run migrations
npx prisma migrate dev

# Seed initial data (roles, modules)
npm run db:seed

# (Optional) Open Prisma Studio to view data
npm run db:studio
```

### 5. Start Development Servers

```bash
# From project root - starts all services
npm run dev

# Or start individually:
cd apps/api && npm run start:dev  # API on :3001
cd apps/web && npm run dev        # Web on :3000
```

### 6. Access the Application

- **Web App**: http://localhost:3000
- **API Docs**: http://localhost:3001/api/v1/docs
- **GraphQL Playground**: http://localhost:3001/graphql
- **Prisma Studio**: http://localhost:5555
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)

## Project Structure

```
Smart-ERP-WMS-PMS/
├── apps/
│   ├── api/                    # NestJS Backend
│   │   ├── src/
│   │   │   ├── core/          # Core services (auth, tenant, modules)
│   │   │   ├── modules/       # Business modules
│   │   │   ├── common/        # Shared utilities
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   └── prisma/
│   │       ├── schema.prisma  # Database schema
│   │       └── seed.ts        # Seed data
│   │
│   └── web/                   # Next.js Frontend
│       ├── src/
│       │   ├── app/           # App router pages
│       │   ├── components/    # React components
│       │   ├── lib/           # Utilities
│       │   └── modules/       # Module-specific components
│       └── public/
│
├── packages/                  # Shared packages (future)
│   ├── types/                # Shared TypeScript types
│   ├── ui/                   # Shared UI components
│   └── utils/                # Shared utilities
│
├── docker/                   # Docker configurations
├── docs/                     # Documentation
├── docker-compose.yml
├── turbo.json               # Turborepo config
└── package.json
```

## Development Workflow

### Running in Development Mode

```bash
# Run all apps with hot-reload
npm run dev

# Run specific app
npm run dev --filter=api
npm run dev --filter=web

# Run tests
npm run test

# Lint code
npm run lint

# Format code
npm run format
```

### Creating a New Module

1. **Backend (API)**

```bash
cd apps/api

# Create module directory
mkdir -p src/modules/my-module

# Generate module files
nest g module modules/my-module
nest g service modules/my-module
nest g controller modules/my-module
```

2. **Add to app.module.ts**

```typescript
import { MyModuleModule } from './modules/my-module/my-module.module';

@Module({
  imports: [
    // ... other modules
    MyModuleModule,
  ],
})
export class AppModule {}
```

3. **Frontend (Web)**

```bash
cd apps/web

# Create module directory
mkdir -p src/modules/my-module

# Create components, pages, etc.
```

### Database Workflow

```bash
# After modifying schema.prisma:

# Create migration
npx prisma migrate dev --name add_new_feature

# Apply migrations in production
npx prisma migrate deploy

# Reset database (development only!)
npx prisma migrate reset

# Generate Prisma client after schema changes
npx prisma generate
```

## Module Development

### Backend Module Structure

Each business module should follow this structure:

```
src/modules/finance/
├── finance.module.ts          # Module definition
├── finance.service.ts         # Business logic
├── finance.controller.ts      # REST endpoints
├── finance.resolver.ts        # GraphQL resolver (optional)
├── dto/                       # Data transfer objects
│   ├── create-transaction.dto.ts
│   └── update-transaction.dto.ts
├── entities/                  # Response entities
│   └── transaction.entity.ts
└── tests/                     # Unit tests
    └── finance.service.spec.ts
```

### Frontend Module Structure

```
src/modules/finance/
├── components/               # Module-specific components
│   ├── TransactionList.tsx
│   └── TransactionForm.tsx
├── pages/                    # Module pages
│   └── FinancePage.tsx
├── hooks/                    # Custom hooks
│   └── useTransactions.ts
└── types/                    # TypeScript types
    └── index.ts
```

## API Development

### Creating a REST Endpoint

```typescript
@Controller('finance/transactions')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class TransactionController {
  constructor(private readonly service: TransactionService) {}

  @Get()
  async findAll(@CurrentUser('tenantId') tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Post()
  async create(
    @CurrentUser('tenantId') tenantId: string,
    @Body() dto: CreateTransactionDto,
  ) {
    return this.service.create(tenantId, dto);
  }
}
```

### Creating a GraphQL Resolver

```typescript
@Resolver(() => Transaction)
export class TransactionResolver {
  constructor(private readonly service: TransactionService) {}

  @Query(() => [Transaction])
  @UseGuards(GqlAuthGuard)
  async transactions(@CurrentUser('tenantId') tenantId: string) {
    return this.service.findAll(tenantId);
  }

  @Mutation(() => Transaction)
  @UseGuards(GqlAuthGuard)
  async createTransaction(
    @CurrentUser('tenantId') tenantId: string,
    @Args('input') input: CreateTransactionInput,
  ) {
    return this.service.create(tenantId, input);
  }
}
```

## Testing

### Unit Tests

```bash
# Run all tests
npm run test

# Run tests for specific app
npm run test --filter=api

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:cov
```

### E2E Tests

```bash
# Run e2e tests
npm run test:e2e
```

### Writing Tests

```typescript
describe('FinanceService', () => {
  let service: FinanceService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [FinanceService, PrismaService],
    }).compile();

    service = module.get<FinanceService>(FinanceService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  it('should create a transaction', async () => {
    const result = await service.create(tenantId, dto);
    expect(result).toBeDefined();
    expect(result.amount).toBe(dto.amount);
  });
});
```

## Environment Variables

### API (.env)

```bash
# Database
DATABASE_URL="postgresql://erp_user:erp_password@localhost:5432/erp_development"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET=your-super-secret-key
JWT_EXPIRATION=1h
JWT_REFRESH_EXPIRATION=7d

# API
PORT=3001
NODE_ENV=development

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Web (.env.local)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WS_URL=ws://localhost:3001
```

## Docker Commands

```bash
# Start all services
npm run docker:up

# Stop all services
npm run docker:down

# View logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f api
docker-compose logs -f postgres

# Restart a service
docker-compose restart api

# Remove volumes (WARNING: deletes data!)
docker-compose down -v
```

## Database Management

### Migrations

```bash
# Create a new migration
npx prisma migrate dev --name migration_name

# Apply migrations
npx prisma migrate deploy

# Check migration status
npx prisma migrate status

# Reset database (dev only)
npx prisma migrate reset
```

### Seeding

```bash
# Run seed script
npm run db:seed

# Modify seed data in: apps/api/prisma/seed.ts
```

### Prisma Studio

```bash
# Open Prisma Studio (database GUI)
npm run db:studio
```

## Debugging

### VS Code

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug API",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "start:debug"],
      "cwd": "${workspaceFolder}/apps/api",
      "console": "integratedTerminal",
      "skipFiles": ["<node_internals>/**"]
    }
  ]
}
```

### API Debugging

```bash
cd apps/api
npm run start:debug
```

Then attach your debugger to port 9229.

## Common Issues

### Port Already in Use

```bash
# Find and kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3002 npm run dev
```

### Database Connection Issues

```bash
# Check if PostgreSQL is running
docker-compose ps

# Restart PostgreSQL
docker-compose restart postgres

# Check logs
docker-compose logs postgres
```

### Prisma Client Issues

```bash
# Regenerate Prisma client
npx prisma generate

# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production deployment instructions.

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Docker Documentation](https://docs.docker.com)

## Getting Help

- Create an issue on GitHub
- Check existing documentation
- Review code comments

## Contributing

1. Create a feature branch
2. Make your changes
3. Write tests
4. Submit a pull request

## License

Proprietary - All rights reserved
