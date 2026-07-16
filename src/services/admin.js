/**
 * Admin Service (Mock API)
 */
export const AdminService = {
  getUsers: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  addUser: async (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 600);
    });
  },

  updateUser: async (userId, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 400);
    });
  },

  deleteUser: async (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 400);
    });
  },

  resolveSuspicious: async (txId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 400);
    });
  }
};
