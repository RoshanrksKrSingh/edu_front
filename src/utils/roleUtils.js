// src/utils/roleUtils.js

/**
 * Check if user has at least one of the required roles.
 * @param {string} userRole - The current user's role.
 * @param {string[]} allowedRoles - Array of roles allowed for an action/page.
 * @returns {boolean}
 */
export const hasRole = (userRole, allowedRoles = []) => {
  if (!userRole) return false;
  return allowedRoles.includes(userRole);
};

/**
 * Get a friendly role label from the role key.
 * @param {string} role - Role key (admin, teacher, student)
 * @returns {string}
 */
export const getRoleLabel = (role) => {
  switch (role) {
    case "admin":
      return "Administrator";
    case "teacher":
      return "Teacher";
    case "student":
      return "Student";
    default:
      return "User";
  }
};

/**
 * Roles hierarchy for permission levels.
 * Higher index means higher permission.
 */
export const rolesHierarchy = ["student", "teacher", "admin"];

/**
 * Check if userRole has equal or higher permission than requiredRole.
 * @param {string} userRole
 * @param {string} requiredRole
 * @returns {boolean}
 */
export const hasPermission = (userRole, requiredRole) => {
  const userIndex = rolesHierarchy.indexOf(userRole);
  const requiredIndex = rolesHierarchy.indexOf(requiredRole);
  if (userIndex === -1 || requiredIndex === -1) return false;
  return userIndex >= requiredIndex;
};
