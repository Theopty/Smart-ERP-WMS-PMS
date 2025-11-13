import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentTenant = createParamDecorator(
  (data: unknown, context: ExecutionContext) => {
    let tenant;

    if (context.getType() === 'http') {
      // REST API
      const request = context.switchToHttp().getRequest();
      tenant = request.tenant;
    } else {
      // GraphQL
      const ctx = GqlExecutionContext.create(context);
      tenant = ctx.getContext().req.tenant;
    }

    return tenant;
  },
);
