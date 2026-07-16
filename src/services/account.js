/**
 * Account Service (Mock API)
 */
export const AccountService = {
  getProfile: async (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, userId });
      }, 300);
    });
  },

  updateProfile: async (userId, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, data });
      }, 400);
    });
  }
};
