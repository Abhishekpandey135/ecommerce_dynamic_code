export const ADMIN_ROLES = ['admin', 'manager', 'staff'];

export const isAdminRole = (role) => ADMIN_ROLES.includes(role);

export const getPostAuthPath = (role) => {
  if (isAdminRole(role)) return '/admin';
  return '/dashboard';
};

export const getRoleLabel = (role) => {
  const labels = { admin: 'Admin', manager: 'Manager', staff: 'Staff', customer: 'Customer' };
  return labels[role] || role;
};
