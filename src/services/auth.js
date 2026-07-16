/**
 * Authentication Service (Mock API using Axios-like structures)
 */
export const AuthService = {
  login: async (email, password, role = 'user') => {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Validation is actually handled inside Context but this represents a network hit
        resolve({ success: true, email, role });
      }, 500);
    });
  },

  register: async (name, email, phone, password) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, email });
      }, 600);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 200);
    });
  }
};
