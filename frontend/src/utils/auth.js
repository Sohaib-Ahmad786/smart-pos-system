/**
 * Save JWT Token
 */
export const saveToken = (token) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("token", token);
  }
};

/**
 * Get JWT Token
 */
export const getToken = () => {
  if (typeof window !== "undefined") {
    return localStorage.getItem("token");
  }

  return null;
};

/**
 * Remove JWT Token
 */
export const removeToken = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("token");
  }
};

/**
 * Save Logged In User
 */
export const saveUser = (user) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("user", JSON.stringify(user));
  }
};

/**
 * Get Logged In User
 */
export const getUser = () => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
  }

  return null;
};

/**
 * Remove Logged In User
 */
export const removeUser = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user");
  }
};

/**
 * Check Authentication Status
 */
export const isAuthenticated = () => {
  const token = getToken();

  return !!token;
};

/**
 * Clear Complete Auth Data
 */
export const clearAuthData = () => {
  removeToken();
  removeUser();
};
