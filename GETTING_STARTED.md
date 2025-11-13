# Getting Started with Smart ERP/WMS/PMS

Welcome! This guide will help you get the system up and running in less than 10 minutes.

## Quick Start (5 Minutes)

### 1. Prerequisites Check

Make sure you have:
- ✅ Node.js 18 or higher (`node --version`)
- ✅ Docker and Docker Compose (`docker --version`)
- ✅ Git (`git --version`)

### 2. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd Smart-ERP-WMS-PMS

# Install all dependencies
npm install
```

### 3. Start Infrastructure

```bash
# Start PostgreSQL, Redis, and MinIO
npm run docker:up

# Wait about 30 seconds for services to be ready
```

### 4. Setup Database

```bash
# Setup and seed the database
npm run db:migrate
npm run db:seed
```

### 5. Start the Application

```bash
# Start both API and Web app
npm run dev
```

### 6. Open Your Browser

- 🌐 **Web App**: http://localhost:3000
- 📚 **API Docs**: http://localhost:3001/api/v1/docs
- 🔍 **GraphQL**: http://localhost:3001/graphql

## Create Your First Account

1. Go to http://localhost:3000
2. Click "Get Started"
3. Fill in your details:
   - Email: your@email.com
   - Password: (minimum 8 characters)
   - Name: Your Name
   - Company: Your Company Name
4. Click "Register"
5. You're in! 🎉

## What's Included?

### 14 Business Modules

Your trial includes access to all modules:

1. **Finance & Accounting** - GL, AP, AR, Tax Management
2. **Procurement** - Purchase Orders, Vendor Management
3. **Inventory & WMS** - Warehouse Management, Stock Control
4. **Manufacturing** - BOM, MRP, Shop Floor Control
5. **Sales & Distribution** - Sales Orders, Delivery
6. **CRM** - Lead Management, Marketing
7. **HRM** - Employee Records, Payroll
8. **Project Management** - Tasks, Time Tracking
9. **Asset Management** - Asset Register, Maintenance
10. **E-Commerce & POS** - Web Shop, Point of Sale
11. **Supply Chain** - Forecasting, Planning
12. **Business Intelligence** - Dashboards, Analytics
13. **Compliance** - Audit Logs, Access Control
14. **Integration Layer** - APIs, Webhooks, EDI

## Next Steps

### Explore the Dashboard

After logging in, you'll see:
- **Module Marketplace**: Activate/deactivate modules
- **Dashboard**: Real-time metrics and KPIs
- **Settings**: Customize your experience

### Activate Your First Module

1. Go to "Module Marketplace"
2. Find "Finance & Accounting"
3. Click "Activate"
4. Select features you want (base $5/mo + $1/feature)
5. Start using it!

### Customize Pages

One of the unique features of this ERP:

1. Go to any page (e.g., Chart of Accounts)
2. Click the "Customize" button
3. Add/remove fields
4. Rearrange layout
5. Save your configuration

Your changes apply only to you, or you can set them as default for your organization.

## Sample Data

The seed script creates:
- **3 Roles**: Admin, Manager, User
- **14 Modules**: All business modules
- **Sample Pricing**: $5 base + $1 per feature

You can modify the seed data in `apps/api/prisma/seed.ts`.

## Development Tools

### API Documentation

Visit http://localhost:3001/api/v1/docs to see:
- All available endpoints
- Request/response schemas
- Try out API calls directly

### GraphQL Playground

Visit http://localhost:3001/graphql for:
- Interactive GraphQL queries
- Schema exploration
- Query documentation

### Database GUI

```bash
npm run db:studio
```

Opens Prisma Studio at http://localhost:5555 to:
- View all tables
- Edit data directly
- Explore relationships

## Common First-Time Issues

### "Port 3000 already in use"

```bash
# Find and kill the process
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3002 npm run dev
```

### "Database connection failed"

```bash
# Check if Docker services are running
docker-compose ps

# Restart services
npm run docker:down
npm run docker:up

# Wait 30 seconds and try again
```

### "Prisma client not generated"

```bash
cd apps/api
npx prisma generate
```

## Architecture Overview

```
┌─────────────────────────────────────────┐
│        Next.js Frontend (React)         │
│              Port 3000                  │
└─────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────┐
│        NestJS API (TypeScript)          │
│              Port 3001                  │
│  ┌──────────────────────────────────┐  │
│  │  Auth  │ Tenant │ Modules │ ...  │  │
│  └──────────────────────────────────┘  │
└─────────────────────────────────────────┘
                    ▼
┌─────────────────────────────────────────┐
│    PostgreSQL    │    Redis    │ MinIO  │
│    Port 5432     │  Port 6379  │ 9000   │
└─────────────────────────────────────────┘
```

## Pricing Model (Your Deployment)

When deploying for customers:

- **Base Module**: $5/month
- **Each Add-on**: $1/month
- **Example**:
  - Finance (base) = $5
  - + Cost Accounting = $1
  - + Multi-currency = $1
  - **Total**: $7/month

Fully configurable in the module registry!

## Support & Resources

- 📖 **Full Documentation**: See [DEVELOPMENT.md](./DEVELOPMENT.md)
- 🏗️ **Architecture**: See [ARCHITECTURE.md](./ARCHITECTURE.md)
- 🐛 **Issues**: Create an issue on GitHub
- 💬 **Questions**: Check documentation first

## What to Build Next?

Here are some ideas:

1. **Implement a Module**: Finish Finance module implementation
2. **Custom Integration**: Connect to external API
3. **Mobile App**: React Native app using the same API
4. **Reports**: Add custom report generation
5. **Workflows**: Build approval workflows
6. **Notifications**: Email/SMS notifications
7. **Multi-language**: i18n support
8. **Dark Mode**: Theme switching

## Contributing

We welcome contributions!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

Proprietary - All rights reserved

---

**Ready to build something amazing? Let's go! 🚀**
