import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const BankContext = createContext(null);

export const BankProvider = ({ children }) => {
  const { currentUser, updateProfile } = useAuth();
  const [users, setUsers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);

  // Load and Seed Databases
  useEffect(() => {
    // 1. Seed Users Database
    let localUsers = localStorage.getItem('bank_database_users');
    if (!localUsers) {
      const defaultUsers = [
        {
          id: 'usr-1',
          name: 'Dinesh Kumar',
          email: 'dinesh@bank.com',
          phone: '9876543210',
          password: 'dinesh123',
          accountNumber: '50201012345',
          ifsc: 'SDBK0001024',
          balance: 75400.00,
          status: 'active',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
          createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString() // 30 days ago
        },
        {
          id: 'usr-2',
          name: 'Jane Doe',
          email: 'jane@bank.com',
          phone: '9123456780',
          password: 'jane123',
          accountNumber: '50201098765',
          ifsc: 'SDBK0001024',
          balance: 28450.00,
          status: 'active',
          avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
          createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'usr-3',
          name: 'John Smith',
          email: 'john@bank.com',
          phone: '8765432109',
          password: 'john123',
          accountNumber: '50201011122',
          ifsc: 'SDBK0001024',
          balance: 4500.00,
          status: 'locked',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
          createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      localStorage.setItem('bank_database_users', JSON.stringify(defaultUsers));
      localUsers = JSON.stringify(defaultUsers);
    }
    setUsers(JSON.parse(localUsers));

    // 2. Seed Transactions
    let localTransactions = localStorage.getItem('bank_database_transactions');
    if (!localTransactions) {
      const defaultTransactions = [
        {
          id: 'tx-1',
          type: 'deposit',
          amount: 50000.00,
          senderName: 'Dinesh Kumar',
          senderAccount: 'Cash Deposit',
          receiverName: 'Dinesh Kumar',
          receiverAccount: '50201012345',
          description: 'Initial Cash Deposit at Branch',
          status: 'completed',
          isSuspicious: false,
          date: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'tx-2',
          type: 'transfer',
          amount: 15000.00,
          senderName: 'Jane Doe',
          senderAccount: '50201098765',
          receiverName: 'Dinesh Kumar',
          receiverAccount: '50201012345',
          description: 'Payment for consulting services',
          status: 'completed',
          isSuspicious: false,
          date: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'tx-3',
          type: 'withdraw',
          amount: 3000.00,
          senderName: 'Dinesh Kumar',
          senderAccount: '50201012345',
          receiverName: 'ATM Withdrawal',
          receiverAccount: 'ATM',
          description: 'Cash withdrawal from ATM',
          status: 'completed',
          isSuspicious: false,
          date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
          id: 'tx-4',
          type: 'transfer',
          amount: 12000.00,
          senderName: 'Dinesh Kumar',
          senderAccount: '50201012345',
          receiverName: 'External Account (Unknown)',
          receiverAccount: '11002233445',
          description: 'URGENT cryptocurrency buy',
          status: 'completed',
          isSuspicious: true, // Flagged because exceeding limit / description match
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
        }
      ];
      localStorage.setItem('bank_database_transactions', JSON.stringify(defaultTransactions));
      localTransactions = JSON.stringify(defaultTransactions);
    }
    setTransactions(JSON.parse(localTransactions));

    // 3. Seed Expenses
    let localExpenses = localStorage.getItem('bank_database_expenses');
    if (!localExpenses) {
      const defaultExpenses = [
        {
          id: 'exp-1',
          userId: 'usr-1',
          category: 'Utilities',
          amount: 1500.00,
          date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Electricity Bill payment'
        },
        {
          id: 'exp-2',
          userId: 'usr-1',
          category: 'Food',
          amount: 850.00,
          date: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Dinner at Bistro'
        },
        {
          id: 'exp-3',
          userId: 'usr-1',
          category: 'Entertainment',
          amount: 1200.00,
          date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Cinema and popcorn'
        },
        {
          id: 'exp-4',
          userId: 'usr-1',
          category: 'Rent',
          amount: 12000.00,
          date: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Monthly Flat Rent'
        },
        {
          id: 'exp-5',
          userId: 'usr-2',
          category: 'Shopping',
          amount: 4500.00,
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          notes: 'Office Clothes'
        }
      ];
      localStorage.setItem('bank_database_expenses', JSON.stringify(defaultExpenses));
      localExpenses = JSON.stringify(defaultExpenses);
    }
    setExpenses(JSON.parse(localExpenses));

    // 4. Seed Audit Logs
    let localAudit = localStorage.getItem('bank_database_audit');
    if (!localAudit) {
      const defaultAudit = [
        {
          id: 'audit-1',
          timestamp: new Date(Date.now() - 25 * 24 * 60 * 60 * 1000).toISOString(),
          userId: 'usr-1',
          userEmail: 'dinesh@bank.com',
          action: 'User Registered',
          details: 'Account created with automatic welcome balance of $10,000',
          type: 'info'
        },
        {
          id: 'audit-2',
          timestamp: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
          userId: 'usr-1',
          userEmail: 'dinesh@bank.com',
          action: 'Transfer Received',
          details: 'Received $15,000 from Jane Doe (50201098765)',
          type: 'info'
        },
        {
          id: 'audit-3',
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          userId: 'usr-1',
          userEmail: 'dinesh@bank.com',
          action: 'Suspicious Flag Raised',
          details: 'Transfer of $12,000 to 11002233445 flagged due to suspicious pattern',
          type: 'danger'
        }
      ];
      localStorage.setItem('bank_database_audit', JSON.stringify(defaultAudit));
      localAudit = JSON.stringify(defaultAudit);
    }
    setAuditLogs(JSON.parse(localAudit));
  }, []);

  // Helper: Add Audit Log
  const addAuditLog = (action, details, type = 'info', userId = '', userEmail = '') => {
    const newLog = {
      id: `audit-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: userId || (currentUser ? currentUser.id : 'system'),
      userEmail: userEmail || (currentUser ? currentUser.email : 'system@bank.com'),
      action,
      details,
      type
    };
    const updatedLogs = [newLog, ...auditLogs];
    setAuditLogs(updatedLogs);
    localStorage.setItem('bank_database_audit', JSON.stringify(updatedLogs));
  };

  // Perform Deposit
  const performDeposit = (amount, description = 'Online Deposit') => {
    if (!currentUser || currentUser.role !== 'user') return { success: false, message: 'Unauthenticated User' };
    const numAmount = parseFloat(amount);
    
    // Update Users State
    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
        const newBal = user.balance + numAmount;
        // Update user session too
        updateProfile({ balance: newBal });
        return { ...user, balance: newBal };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('bank_database_users', JSON.stringify(updatedUsers));

    // Log Transaction
    const newTx = {
      id: `tx-${Date.now()}`,
      type: 'deposit',
      amount: numAmount,
      senderName: currentUser.name,
      senderAccount: 'Cash/Card Online',
      receiverName: currentUser.name,
      receiverAccount: currentUser.accountNumber,
      description,
      status: 'completed',
      isSuspicious: false,
      date: new Date().toISOString()
    };
    const updatedTxs = [newTx, ...transactions];
    setTransactions(updatedTxs);
    localStorage.setItem('bank_database_transactions', JSON.stringify(updatedTxs));

    addAuditLog('Deposit Completed', `Deposited $${numAmount} successfully. description: ${description}`);
    return { success: true, transaction: newTx };
  };

  // Perform Withdraw
  const performWithdraw = (amount, description = 'Online Withdrawal') => {
    if (!currentUser || currentUser.role !== 'user') return { success: false, message: 'Unauthenticated User' };
    const numAmount = parseFloat(amount);

    const userRecord = users.find(u => u.id === currentUser.id);
    if (!userRecord || userRecord.balance < numAmount) {
      return { success: false, message: 'Insufficient funds in your account.' };
    }

    // Update Users State
    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
        const newBal = user.balance - numAmount;
        updateProfile({ balance: newBal });
        return { ...user, balance: newBal };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('bank_database_users', JSON.stringify(updatedUsers));

    // Log Transaction
    const newTx = {
      id: `tx-${Date.now()}`,
      type: 'withdraw',
      amount: numAmount,
      senderName: currentUser.name,
      senderAccount: currentUser.accountNumber,
      receiverName: 'Atm/Online Cash Out',
      receiverAccount: 'Cash Drawer',
      description,
      status: 'completed',
      isSuspicious: false,
      date: new Date().toISOString()
    };
    const updatedTxs = [newTx, ...transactions];
    setTransactions(updatedTxs);
    localStorage.setItem('bank_database_transactions', JSON.stringify(updatedTxs));

    addAuditLog('Withdrawal Completed', `Withdrew $${numAmount} successfully. description: ${description}`);
    return { success: true, transaction: newTx };
  };

  // Perform Transfer
  const performTransfer = (receiverAccount, receiverIFSC, amount, description = 'Funds Transfer') => {
    if (!currentUser || currentUser.role !== 'user') return { success: false, message: 'Unauthenticated User' };
    const numAmount = parseFloat(amount);

    const userRecord = users.find(u => u.id === currentUser.id);
    if (!userRecord || userRecord.balance < numAmount) {
      return { success: false, message: 'Insufficient funds.' };
    }

    // Check if receiver is internal user
    const recipientUser = users.find(u => u.accountNumber === receiverAccount);
    const receiverName = recipientUser ? recipientUser.name : `External Account (${receiverAccount})`;
    
    // Suspicious pattern checklist: transfers > $10,000 or specific keywords like crypto/hack
    const isSuspicious = numAmount >= 10000 || /crypto|urgent|tax|hack|lottery/i.test(description);

    // Update Sender Balance
    const updatedUsers = users.map((user) => {
      if (user.id === currentUser.id) {
        const newBal = user.balance - numAmount;
        updateProfile({ balance: newBal });
        return { ...user, balance: newBal };
      }
      // If internal receiver, credit balance
      if (recipientUser && user.id === recipientUser.id) {
        return { ...user, balance: user.balance + numAmount };
      }
      return user;
    });
    setUsers(updatedUsers);
    localStorage.setItem('bank_database_users', JSON.stringify(updatedUsers));

    // Log Transaction
    const newTx = {
      id: `tx-${Date.now()}`,
      type: 'transfer',
      amount: numAmount,
      senderName: currentUser.name,
      senderAccount: currentUser.accountNumber,
      receiverName,
      receiverAccount,
      receiverIFSC,
      description,
      status: 'completed',
      isSuspicious,
      date: new Date().toISOString()
    };
    const updatedTxs = [newTx, ...transactions];
    setTransactions(updatedTxs);
    localStorage.setItem('bank_database_transactions', JSON.stringify(updatedTxs));

    // Log Audit
    if (isSuspicious) {
      addAuditLog(
        'Suspicious Transfer Detected',
        `Transfer of $${numAmount} to ${receiverName} flagged as suspicious. Reason: ${numAmount >= 10000 ? 'Exceeds limit' : 'Suspicious keywords'}`,
        'danger'
      );
    } else {
      addAuditLog('Transfer Completed', `Transferred $${numAmount} to ${receiverName} (${receiverAccount})`);
    }

    return { success: true, transaction: newTx };
  };

  // Expenses management
  const logExpense = (category, amount, date, notes) => {
    if (!currentUser) return { success: false, message: 'Unauthenticated User' };
    
    const newExpense = {
      id: `exp-${Date.now()}`,
      userId: currentUser.id,
      category,
      amount: parseFloat(amount),
      date,
      notes
    };

    const updatedExpenses = [newExpense, ...expenses];
    setExpenses(updatedExpenses);
    localStorage.setItem('bank_database_expenses', JSON.stringify(updatedExpenses));

    addAuditLog('Expense Logged', `Logged expense: $${amount} for category ${category}`);
    return { success: true, expense: newExpense };
  };

  const deleteExpense = (id) => {
    const filtered = expenses.filter(e => e.id !== id);
    setExpenses(filtered);
    localStorage.setItem('bank_database_expenses', JSON.stringify(filtered));
    addAuditLog('Expense Deleted', `Deleted expense log record ${id}`);
    return { success: true };
  };

  // Admin Operations: User Management (CRUD)
  const adminAddUser = (userData) => {
    const newUserAccountNumber = String(Math.floor(1000000000 + Math.random() * 9000000000));
    const newUser = {
      id: `usr-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      password: userData.password || 'temp123',
      accountNumber: newUserAccountNumber,
      ifsc: 'SDBK0001024',
      balance: parseFloat(userData.balance) || 0,
      status: userData.status || 'active',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
      createdAt: new Date().toISOString()
    };

    const updated = [...users, newUser];
    setUsers(updated);
    localStorage.setItem('bank_database_users', JSON.stringify(updated));

    addAuditLog('Admin: Created User', `Admin created user profile for ${newUser.name} (${newUser.email})`, 'warning');
    return { success: true, user: newUser };
  };

  const adminUpdateUser = (userId, updatedDetails) => {
    const updated = users.map((u) => {
      if (u.id === userId) {
        return { ...u, ...updatedDetails };
      }
      return u;
    });
    setUsers(updated);
    localStorage.setItem('bank_database_users', JSON.stringify(updated));

    addAuditLog('Admin: Updated User', `Admin updated user information for user ID ${userId}`, 'warning');
    return { success: true };
  };

  const adminDeleteUser = (userId) => {
    const targetUser = users.find(u => u.id === userId);
    const filtered = users.filter(u => u.id !== userId);
    setUsers(filtered);
    localStorage.setItem('bank_database_users', JSON.stringify(filtered));

    addAuditLog('Admin: Deleted User', `Admin deleted user ${targetUser ? targetUser.email : userId}`, 'danger');
    return { success: true };
  };

  // Dismiss Suspicious Alert
  const adminResolveSuspicious = (txId) => {
    const updated = transactions.map((tx) => {
      if (tx.id === txId) {
        return { ...tx, isSuspicious: false };
      }
      return tx;
    });
    setTransactions(updated);
    localStorage.setItem('bank_database_transactions', JSON.stringify(updated));
    addAuditLog('Admin: Dismissed Suspicious Alert', `Cleared suspicious alert for transaction ${txId}`, 'info');
    return { success: true };
  };

  return (
    <BankContext.Provider
      value={{
        users,
        transactions,
        expenses,
        auditLogs,
        performDeposit,
        performWithdraw,
        performTransfer,
        logExpense,
        deleteExpense,
        adminAddUser,
        adminUpdateUser,
        adminDeleteUser,
        adminResolveSuspicious,
        addAuditLog
      }}
    >
      {children}
    </BankContext.Provider>
  );
};

export const useBank = () => {
  const context = useContext(BankContext);
  if (!context) {
    throw new Error('useBank must be used within a BankProvider');
  }
  return context;
};
