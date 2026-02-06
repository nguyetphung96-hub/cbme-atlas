/**
 * Simple role guard placeholder.
 * When you implement real auth, read role from session/JWT and enforce here.
 */
export function requireRole({ role, allowedRoles = [] }) {
  if (!allowedRoles.includes(role)) {
    const err = new Error('Forbidden');
    err.status = 403;
    throw err;
  }
}
