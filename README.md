# Smart ERP/WMS/PMS

A modular, scalable ERP system with dynamic page customization and pay-per-module pricing.

## Features

- **Modular Architecture**: 14 main modules with 100+ sub-modules
- **Dynamic UI**: Customizable pages and forms per tenant
- **Pay-per-module**: Flexible pricing ($5 base + $1 per add-on)
- **Multi-tenant**: Complete data isolation
- **Scalable**: Microservices-ready architecture
- **Modern Stack**: TypeScript, NestJS, Next.js, PostgreSQL

## Modules

1. **Finance & Accounting** - GL, AP, AR, Tax, Cost Accounting, Budgeting
2. **Procurement & Supply Management** - Purchasing, Supplier Management, Sourcing
3. **Inventory & WMS** - Inventory Control, Warehouse Operations, Automation
4. **Manufacturing (MRP/MES)** - BOM, Routing, Production Planning, Shop Floor Control
5. **Sales & Distribution** - Sales Orders, Delivery, Logistics
6. **CRM** - Leads, Opportunities, Marketing Automation, Support
7. **HRM** - Employee Records, Recruitment, Payroll, Time Tracking
8. **Project Management** - Planning, Resource Management, Time Tracking
9. **Asset & Maintenance (EAM/CMMS)** - Asset Register, Preventive Maintenance
10. **E-Commerce & POS** - Web Shop, Point of Sale, Omni-channel
11. **Supply Chain Management** - Demand Forecasting, Distribution Planning
12. **Business Intelligence** - Dashboards, Analytics, Predictive Models
13. **Governance & Compliance** - Access Control, Audit Logs, Compliance
14. **Integration Layer** - APIs, Message Bus, EDI

## Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Smart-ERP-WMS-PMS

# Install dependencies
npm install

# Start infrastructure services (PostgreSQL, Redis, MinIO)
npm run docker:up

# Run database migrations
npm run db:migrate

# Seed initial data
npm run db:seed

# Start development servers
npm run dev
```

### Access Points

- **Web Application**: http://localhost:3000
- **API Server**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs
- **GraphQL Playground**: http://localhost:3001/graphql
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)

## Project Structure

```
Smart-ERP-WMS-PMS/
├── apps/
│   ├── api/              # NestJS Backend API
│   │   ├── src/
│   │   │   ├── modules/  # Business modules
│   │   │   ├── core/     # Core services
│   │   │   └── common/   # Shared utilities
│   │   └── prisma/       # Database schema
│   └── web/              # Next.js Frontend
│       ├── src/
│       │   ├── app/      # App router pages
│       │   ├── components/
│       │   ├── modules/  # Module-specific components
│       │   └── lib/      # Utilities
│       └── public/
├── packages/
│   ├── types/            # Shared TypeScript types
│   ├── ui/               # Shared UI components
│   └── utils/            # Shared utilities
├── docker/               # Docker configurations
└── docs/                 # Documentation

## Development

### Run specific app

```bash
# API only
cd apps/api && npm run start:dev

# Web only
cd apps/web && npm run dev
```

### Database

```bash
# Create migration
npm run db:migrate:create

# Apply migrations
npm run db:migrate

# Reset database
npm run db:reset

# Open Prisma Studio
npm run db:studio
```

### Testing

```bash
# Run all tests
npm run test

# Run tests for specific app
npm run test --filter=api
npm run test --filter=web

# E2E tests
npm run test:e2e
```

## Architecture

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed system architecture documentation.

## Module System

Each module is independently:
- **Activatable**: Can be enabled/disabled per tenant
- **Billable**: Base price + add-ons
- **Customizable**: Pages and forms can be modified
- **Extendable**: Add custom fields and logic

## Dynamic Page Builder

Users can customize pages by:
- Adding/removing widgets
- Rearranging layout
- Showing/hiding fields
- Creating custom views
- Setting field-level permissions

## Pricing Model

- **Base Module**: $5/month
- **Add-on Features**: $1/month each
- **Custom Pricing**: Volume discounts available
- **Annual Billing**: 2 months free

## Deployment

### Docker Production Build

```bash
# Build images
docker-compose -f docker-compose.prod.yml build

# Start services
docker-compose -f docker-compose.prod.yml up -d
```

### Kubernetes

```bash
# Apply configurations
kubectl apply -f k8s/

# Check status
kubectl get pods -n erp-system
```

## License

Proprietary - All rights reserved

## Support

For support, email support@erp-system.com or create an issue.
