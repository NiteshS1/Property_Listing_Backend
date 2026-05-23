import type { NextFunction, Request, Response } from 'express';
import { AuthFailureError } from '../core/ApiError';
import { UserRole } from '../features/auth/constants/user-role';
import { AuthService } from '../features/auth/services/auth.service';
import logger from '../config/logger';
import type { AuthenticatedRequest } from './authorization';

const authentication = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthFailureError('Invalid or missing Authorization header');
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new AuthFailureError('Invalid token format');
    }

    const authService = new AuthService();
    const { valid, id: userId, role } = await authService.validateToken(token);

    if (!valid || !userId || !role) {
      throw new AuthFailureError('Invalid or expired token');
    }

    const authReq = req as AuthenticatedRequest;
    authReq.userId = userId;
    authReq.userRole = role as UserRole;

    next();
  } catch (error) {
    logger.error('Authentication error:', error);
    next(error);
  }
};

export default authentication;
