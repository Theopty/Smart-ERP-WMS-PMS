# Smart ERP/WMS/PMS - System Architecture

## Overview
A modular, scalable ERP system with dynamic page customization and pay-per-module pricing model.

## Core Principles
1. **Modularity** - Each module is independently deployable and billable
2. **Dynamic UI** - Pages and forms can be customized per tenant/user
3. **Scalability** - Microservices-ready architecture
4. **Multi-tenancy** - Support for multiple organizations
5. **Extensibility** - Easy to add new modules and features

## Technology Stack

### Backend
- **Runtime:** Node.js + TypeScript
- **Framework:** NestJS (enterprise-grade, modular architecture)
- **API:** GraphQL (Apollo) + REST (flexibility)
- **Database:** PostgreSQL (transactional data) + JSONB (dynamic configurations)
- **ORM:** Prisma (type-safe, migrations)
- **Cache:** Redis (session, cache, queues)
- **Message Queue:** BullMQ (Redis-based, reliable)
- **Authentication:** JWT + Passport.js (SSO/OAuth2 ready)
- **Authorization:** CASL (permission-based)

### Frontend
- **Framework:** React 18 + TypeScript
- **Meta-framework:** Next.js 14 (App Router)
- **UI Library:** shadcn/ui + Radix UI (accessible, customizable)
- **Styling:** Tailwind CSS
- **State Management:** Zustand + React Query
- **Forms:** React Hook Form + Zod validation
- **Charts:** Recharts + D3.js
- **Grid:** AG-Grid (enterprise features)

### Infrastructure
- **Containerization:** Docker + Docker Compose
- **Orchestration:** Kubernetes (production)
- **CI/CD:** GitHub Actions
- **Monitoring:** Prometheus + Grafana
- **Logging:** Winston + ELK Stack
- **API Documentation:** Swagger/OpenAPI + GraphQL Playground

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                         Frontend (Next.js)                   │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │   CRM    │ │ Finance  │ │   WMS    │ │   MES    │ ...  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│                    │ Dynamic Page Builder │                 │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Gateway (NestJS)                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │ GraphQL API  │ │   REST API   │ │  WebSocket   │       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Core Services Layer                      │
│  ┌────────────────────────────────────────────────────┐    │
│  │  Auth Service  │  Tenant Service  │  Module Manager │    │
│  ├────────────────────────────────────────────────────┤    │
│  │  Page Builder  │  Form Builder   │  Workflow Engine│    │
│  ├────────────────────────────────────────────────────┤    │
│  │  Subscription  │  Pricing Engine │  Payment Gateway│    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Business Modules                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │ Finance  │ │Procurement│ │   WMS    │ │   MRP    │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │  Sales   │ │   CRM    │ │   HRM    │ │ Projects │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐      │
│  │   EAM    │ │ E-Commerce│ │   SCM    │ │    BI    │      │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘      │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Layer                              │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐       │
│  │ PostgreSQL   │ │    Redis     │ │   MinIO/S3   │       │
│  │ (Core Data)  │ │ (Cache/Queue)│ │(File Storage)│       │
│  └──────────────┘ └──────────────┘ └──────────────┘       │
└─────────────────────────────────────────────────────────────┘
```

## Database Schema Design

### Multi-Tenancy Strategy
- **Schema-per-tenant** for data isolation
- Shared tables: `tenants`, `modules`, `subscriptions`
- Tenant-specific: All business data

### Dynamic Customization
```sql
-- Pages can be customized per tenant
page_configurations {
  tenant_id
  module_id
  page_id
  layout JSONB  -- Grid layout, widget positions
  fields JSONB  -- Visible fields, order, validation
  permissions JSONB
}

-- Forms are dynamically generated
form_configurations {
  tenant_id
  form_id
  fields JSONB  -- Field definitions
  validations JSONB
  workflows JSONB
}
```

## Module System

### Module Definition
```typescript
interface Module {
  id: string;
  name: string;
  category: string;
  basePrice: number;
  addOnPrice: number;
  features: Feature[];
  dependencies: string[]; // Required modules
  pages: PageDefinition[];
  entities: EntityDefinition[];
  apis: APIDefinition[];
}
```

### Pricing Model
- Base module: $5/month
- Each add-on feature: +$1/month
- Custom pricing rules per tenant
- Volume discounts
- Annual vs monthly pricing

## Dynamic Page Builder

### Page Configuration
```typescript
interface PageConfig {
  id: string;
  moduleId: string;
  layout: {
    type: 'grid' | 'flex' | 'tabs';
    columns: number;
    widgets: Widget[];
  };
  fields: FieldConfig[];
  actions: Action[];
  permissions: Permission[];
}

interface Widget {
  id: string;
  type: 'table' | 'form' | 'chart' | 'kpi' | 'custom';
  position: { x: number; y: number; w: number; h: number };
  dataSource: string;
  config: Record<string, any>;
}
```

## Security & Compliance

### Authentication
- JWT tokens (access + refresh)
- SSO/SAML 2.0 support
- MFA support
- API keys for integrations

### Authorization
- Role-Based Access Control (RBAC)
- Permission-based access (CASL)
- Field-level security
- Row-level security (RLS)

### Compliance
- Audit logging (all changes tracked)
- GDPR compliance (data export/deletion)
- SOX compliance (financial controls)
- ISO 27001 ready

## Integration Layer

### APIs
- REST API (versioned)
- GraphQL API (flexible queries)
- WebSocket (real-time updates)
- Webhooks (event notifications)

### Message Bus
- Event-driven architecture
- Domain events
- Integration events
- Command/Query separation (CQRS ready)

### External Integrations
- EDI support (EDIFACT, X12)
- Payment gateways (Stripe, PayPal)
- Shipping carriers (FedEx, UPS, DHL)
- Accounting systems (QuickBooks, Xero)
- E-commerce platforms (Shopify, WooCommerce)
- IoT/Machine integration (MQTT, OPC-UA)

## Scalability Strategy

### Horizontal Scaling
- Stateless API servers
- Load balancing (Nginx/HAProxy)
- Database read replicas
- Caching strategy (Redis cluster)

### Vertical Scaling
- Database partitioning
- Table sharding
- Archive old data
- Optimize queries

### Microservices Migration Path
1. Start as modular monolith
2. Extract heavy modules (WMS, MRP)
3. Extract integration layer
4. Extract reporting/BI
5. Full microservices (if needed)

## Development Phases

### Phase 1: Foundation (Current)
- Project setup
- Core authentication/authorization
- Module registry system
- Dynamic page builder
- First module (Finance - GL)

### Phase 2: Core Modules
- Finance & Accounting (complete)
- Procurement
- Inventory & WMS basics
- Sales

### Phase 3: Advanced Modules
- Manufacturing (MRP/MES)
- CRM
- HRM
- Projects

### Phase 4: Enterprise Features
- BI & Analytics
- Advanced WMS (RFID, automation)
- Machine integration
- Advanced integrations

### Phase 5: Optimization
- Performance tuning
- Microservices extraction
- Advanced analytics
- AI/ML features

## Technology Decisions Rationale

**Why NestJS?**
- Enterprise-grade framework
- Built-in modularity
- TypeScript first
- Extensive ecosystem
- Microservices ready

**Why PostgreSQL?**
- ACID compliance (critical for ERP)
- JSONB for dynamic schemas
- Excellent performance
- Rich extensions (PostGIS, TimescaleDB)
- Strong community

**Why Next.js?**
- Server-side rendering (SEO, performance)
- API routes (BFF pattern)
- File-based routing
- Image optimization
- Great developer experience

**Why Prisma?**
- Type-safe database access
- Automatic migrations
- Excellent schema management
- Multi-database support
- Great introspection

## Deployment Strategy

### Development
- Docker Compose (all services)
- Hot reload
- Local PostgreSQL + Redis

### Staging
- Kubernetes cluster
- Separate database
- Real integrations testing

### Production
- Kubernetes (HA setup)
- Multi-region (future)
- Managed PostgreSQL (RDS/CloudSQL)
- Managed Redis (ElastiCache/MemoryStore)
- CDN (CloudFlare/CloudFront)
- Monitoring & alerting

## Success Metrics

### Performance
- API response time < 200ms (p95)
- Page load time < 2s
- Database query time < 50ms (p95)
- 99.9% uptime

### Scalability
- Support 10,000+ concurrent users
- Handle 1M+ transactions/day
- Store 100M+ records
- Sub-second search

### Business
- Module activation rate
- Add-on adoption rate
- Customer retention
- Feature usage analytics
