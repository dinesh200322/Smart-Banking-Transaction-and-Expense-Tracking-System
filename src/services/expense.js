/**
 * Expense Service (Mock API)
 */
export const ExpenseService = {
  getExpenses: async (userId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  },

  addExpense: async (category, amount, date, notes) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 500);
    });
  },

  deleteExpense: async (expenseId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  }
};
