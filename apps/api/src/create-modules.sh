#!/bin/bash

# Script to create basic module structure for all business modules

MODULES=("finance" "procurement" "inventory" "manufacturing" "sales" "crm" "hrm" "project" "asset" "ecommerce" "scm" "bi" "compliance" "integration")

for MODULE in "${MODULES[@]}"; do
  MODULE_PATH="src/modules/$MODULE"

  # Create module file
  cat > "$MODULE_PATH/$MODULE.module.ts" <<EOF
import { Module } from '@nestjs/common';
import { ${MODULE^}Service } from './${MODULE}.service';
import { ${MODULE^}Controller } from './${MODULE}.controller';

@Module({
  controllers: [${MODULE^}Controller],
  providers: [${MODULE^}Service],
  exports: [${MODULE^}Service],
})
export class ${MODULE^}Module {}
EOF

  # Create service file
  cat > "$MODULE_PATH/$MODULE.service.ts" <<EOF
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class ${MODULE^}Service {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement $MODULE service methods
}
EOF

  # Create controller file
  cat > "$MODULE_PATH/$MODULE.controller.ts" <<EOF
import { Controller, Get, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ${MODULE^}Service } from './${MODULE}.service';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';

@ApiTags('$MODULE')
@Controller('$MODULE')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class ${MODULE^}Controller {
  constructor(private readonly ${MODULE}Service: ${MODULE^}Service) {}

  @Get('health')
  async healthCheck() {
    return { module: '$MODULE', status: 'active', message: 'Module is ready for implementation' };
  }
}
EOF

  echo "Created $MODULE module"
done

echo "All business modules created!"
