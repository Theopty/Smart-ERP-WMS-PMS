import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';

@Injectable()
export class EcommerceService {
  constructor(private prisma: PrismaService) {}

  // TODO: Implement ecommerce service methods
}
