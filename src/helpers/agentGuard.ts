import type { RequestHandler } from 'express';
import authentication from './authentication';
import { requireRole } from './authorization';
import { UserRole } from '../features/auth/constants/user-role';

export const agentGuard: RequestHandler[] = [
  authentication,
  requireRole(UserRole.AGENT),
];
