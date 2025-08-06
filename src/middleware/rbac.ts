import { Request, Response, NextFunction } from 'express';

// Define roles and permissions
const rolesPermissions = {
  'admin': ['manage_threads', 'manage_posts', 'manage_comments', 'manage_reports'],
  'user': ['create_posts', 'comment', 'vote', 'report_inappropriate']
};

// Middleware to check permissions
function checkPermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assuming user role is attached to req.user

    if (!rolesPermissions[userRole] || !rolesPermissions[userRole].includes(permission)) {
      return res.status(403).json({ error: 'Forbidden: You do not have the required permissions.' });
    }

    next();
  };
}

export default checkPermission;