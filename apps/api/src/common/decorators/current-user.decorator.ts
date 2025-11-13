import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';

export const CurrentUser = createParamDecorator(
  (data: string, context: ExecutionContext) => {
    let user;

    if (context.getType() === 'http') {
      // REST API
      const request = context.switchToHttp().getRequest();
      user = request.user;
    } else {
      // GraphQL
      const ctx = GqlExecutionContext.create(context);
      user = ctx.getContext().req.user;
    }

    return data ? user?.[data] : user;
  },
);
