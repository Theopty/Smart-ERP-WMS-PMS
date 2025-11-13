import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create system roles
  console.log('Creating roles...');
  const adminRole = await prisma.role.upsert({
    where: { slug: 'admin' },
    update: {},
    create: {
      name: 'Administrator',
      slug: 'admin',
      description: 'Full system access',
      isSystem: true,
      permissions: [
        'system:*',
        'users:*',
        'modules:*',
        'settings:*',
        'billing:*',
      ],
    },
  });

  const managerRole = await prisma.role.upsert({
    where: { slug: 'manager' },
    update: {},
    create: {
      name: 'Manager',
      slug: 'manager',
      description: 'Management access',
      isSystem: true,
      permissions: [
        'users:read',
        'users:update',
        'reports:read',
        'settings:read',
      ],
    },
  });

  const userRole = await prisma.role.upsert({
    where: { slug: 'user' },
    update: {},
    create: {
      name: 'User',
      slug: 'user',
      description: 'Standard user access',
      isSystem: true,
      permissions: ['profile:read', 'profile:update', 'data:read'],
    },
  });

  console.log('✅ Roles created');

  // Create modules
  console.log('Creating modules...');

  const modules = [
    {
      name: 'Finance & Accounting',
      slug: 'finance',
      category: 'Core',
      description: 'Complete financial management including GL, AP, AR, and reporting',
      icon: 'DollarSign',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'gl', name: 'General Ledger', included: true },
        { id: 'ap', name: 'Accounts Payable', included: true },
        { id: 'ar', name: 'Accounts Receivable', included: true },
        { id: 'cost', name: 'Cost Accounting', included: false },
        { id: 'budget', name: 'Budgeting & Forecasting', included: false },
        { id: 'multi-currency', name: 'Multi-currency', included: false },
      ],
      dependencies: [],
      sortOrder: 1,
    },
    {
      name: 'Procurement & Supply Management',
      slug: 'procurement',
      category: 'Core',
      description: 'Purchase orders, vendor management, and strategic sourcing',
      icon: 'ShoppingCart',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'po', name: 'Purchase Orders', included: true },
        { id: 'vendor', name: 'Vendor Management', included: true },
        { id: 'rfq', name: 'RFQ/RFP', included: false },
        { id: 'contracts', name: 'Contracts Management', included: false },
      ],
      dependencies: [],
      sortOrder: 2,
    },
    {
      name: 'Inventory & WMS',
      slug: 'inventory',
      category: 'Core',
      description: 'Warehouse management, stock control, and inventory optimization',
      icon: 'Package',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'stock', name: 'Stock Control', included: true },
        { id: 'wms', name: 'Warehouse Operations', included: true },
        { id: 'barcode', name: 'Barcode/RFID', included: false },
        { id: 'automation', name: 'Warehouse Automation', included: false },
        { id: 'lot-tracking', name: 'Lot/Batch Tracking', included: false },
      ],
      dependencies: [],
      sortOrder: 3,
    },
    {
      name: 'Manufacturing (MRP/MES)',
      slug: 'manufacturing',
      category: 'Advanced',
      description: 'Production planning, BOM management, and shop floor control',
      icon: 'Factory',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'bom', name: 'Bill of Materials', included: true },
        { id: 'routing', name: 'Routing & Operations', included: true },
        { id: 'mrp', name: 'MRP Planning', included: false },
        { id: 'mes', name: 'Shop Floor Control', included: false },
        { id: 'quality', name: 'Quality Management', included: false },
      ],
      dependencies: ['inventory'],
      sortOrder: 4,
    },
    {
      name: 'Sales & Distribution',
      slug: 'sales',
      category: 'Core',
      description: 'Sales orders, quotations, and delivery management',
      icon: 'TrendingUp',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'orders', name: 'Sales Orders', included: true },
        { id: 'quotes', name: 'Quotations', included: true },
        { id: 'delivery', name: 'Delivery Management', included: false },
        { id: 'pricing', name: 'Advanced Pricing', included: false },
      ],
      dependencies: [],
      sortOrder: 5,
    },
    {
      name: 'CRM',
      slug: 'crm',
      category: 'Core',
      description: 'Customer relationship management and marketing automation',
      icon: 'Users',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'leads', name: 'Lead Management', included: true },
        { id: 'contacts', name: 'Contact Management', included: true },
        { id: 'marketing', name: 'Marketing Automation', included: false },
        { id: 'support', name: 'Customer Support', included: false },
      ],
      dependencies: [],
      sortOrder: 6,
    },
    {
      name: 'Human Resources',
      slug: 'hrm',
      category: 'Core',
      description: 'Employee management, payroll, and time tracking',
      icon: 'Briefcase',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'employees', name: 'Employee Records', included: true },
        { id: 'attendance', name: 'Time & Attendance', included: true },
        { id: 'payroll', name: 'Payroll', included: false },
        { id: 'recruitment', name: 'Recruitment', included: false },
        { id: 'performance', name: 'Performance Management', included: false },
      ],
      dependencies: [],
      sortOrder: 7,
    },
    {
      name: 'Project Management',
      slug: 'project',
      category: 'Advanced',
      description: 'Project planning, resource management, and time tracking',
      icon: 'Layout',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'projects', name: 'Project Planning', included: true },
        { id: 'tasks', name: 'Task Management', included: true },
        { id: 'resources', name: 'Resource Management', included: false },
        { id: 'timesheet', name: 'Time Tracking', included: false },
      ],
      dependencies: [],
      sortOrder: 8,
    },
    {
      name: 'Asset & Maintenance (EAM)',
      slug: 'asset',
      category: 'Advanced',
      description: 'Asset management and preventive maintenance',
      icon: 'Tool',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'assets', name: 'Asset Register', included: true },
        { id: 'maintenance', name: 'Work Orders', included: true },
        { id: 'preventive', name: 'Preventive Maintenance', included: false },
        { id: 'iot', name: 'IoT Integration', included: false },
      ],
      dependencies: [],
      sortOrder: 9,
    },
    {
      name: 'E-Commerce & POS',
      slug: 'ecommerce',
      category: 'Advanced',
      description: 'Online store and point of sale',
      icon: 'ShoppingBag',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'webshop', name: 'Web Shop', included: true },
        { id: 'pos', name: 'Point of Sale', included: false },
        { id: 'payments', name: 'Payment Gateway', included: false },
      ],
      dependencies: ['sales', 'inventory'],
      sortOrder: 10,
    },
    {
      name: 'Supply Chain Management',
      slug: 'scm',
      category: 'Advanced',
      description: 'Demand forecasting and distribution planning',
      icon: 'Truck',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'forecast', name: 'Demand Forecasting', included: true },
        { id: 'planning', name: 'Distribution Planning', included: false },
      ],
      dependencies: ['inventory'],
      sortOrder: 11,
    },
    {
      name: 'Business Intelligence',
      slug: 'bi',
      category: 'Analytics',
      description: 'Dashboards, reports, and predictive analytics',
      icon: 'BarChart',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'dashboards', name: 'Dashboards', included: true },
        { id: 'reports', name: 'Custom Reports', included: true },
        { id: 'analytics', name: 'Predictive Analytics', included: false },
      ],
      dependencies: [],
      sortOrder: 12,
    },
    {
      name: 'Compliance & Governance',
      slug: 'compliance',
      category: 'Security',
      description: 'Audit logs, access control, and compliance management',
      icon: 'Shield',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'audit', name: 'Audit Logs', included: true },
        { id: 'access', name: 'Access Control', included: true },
        { id: 'gdpr', name: 'GDPR Tools', included: false },
      ],
      dependencies: [],
      sortOrder: 13,
    },
    {
      name: 'Integration Layer',
      slug: 'integration',
      category: 'Technical',
      description: 'APIs, webhooks, and external integrations',
      icon: 'Link',
      basePrice: 5.0,
      addOnPrice: 1.0,
      features: [
        { id: 'api', name: 'REST API', included: true },
        { id: 'webhooks', name: 'Webhooks', included: true },
        { id: 'edi', name: 'EDI Integration', included: false },
      ],
      dependencies: [],
      sortOrder: 14,
    },
  ];

  for (const moduleData of modules) {
    await prisma.module.upsert({
      where: { slug: moduleData.slug },
      update: {},
      create: {
        name: moduleData.name,
        slug: moduleData.slug,
        category: moduleData.category,
        description: moduleData.description,
        icon: moduleData.icon,
        basePrice: moduleData.basePrice,
        addOnPrice: moduleData.addOnPrice,
        features: moduleData.features,
        dependencies: moduleData.dependencies,
        isActive: true,
        sortOrder: moduleData.sortOrder,
      },
    });
  }

  console.log('✅ Modules created');
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
