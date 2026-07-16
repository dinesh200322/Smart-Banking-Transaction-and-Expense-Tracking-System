/**
 * Transaction Service (Mock API)
 */
export const TransactionService = {
  getTransactions: async (accountNumber) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 400);
    });
  },

  deposit: async (amount, description) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 600);
    });
  },

  withdraw: async (amount, description) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 600);
    });
  },

  transfer: async (receiverAccount, receiverIFSC, amount, description) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 800);
    });
  }
};
