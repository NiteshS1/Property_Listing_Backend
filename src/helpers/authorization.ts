import type { NextFunction, Request, Response } from 'express';
import { ForbiddenError } from '../core/ApiError';
import { UserRole } from '../features/auth/constants/user-role';

export type AuthenticatedRequest = Request & {
  userId: string;
  userRole: UserRole;
};

export const requireRole =
  (...roles: UserRole[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const userRole = (req as AuthenticatedRequest).userRole;
    if (!userRole || !roles.includes(userRole)) {
      return next(new ForbiddenError('You do not have permission for this action'));
    }
    next();
  };
