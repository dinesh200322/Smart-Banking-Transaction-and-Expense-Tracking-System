/**
 * Validates whether an email format is valid.
 * @param {string} email 
 * @returns {boolean}
 */
export const validateEmail = (email) => {
  const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return re.test(String(email).toLowerCase());
};

/**
 * Validates password strength: at least 6 characters, includes at least one number and one letter.
 * @param {string} password 
 * @returns {boolean}
 */
export const validatePassword = (password) => {
  if (!password || password.length < 6) return false;
  const hasLetter = /[a-zA-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  return hasLetter && hasNumber;
};

/**
 * Validates a mobile phone number (10 digits).
 * @param {string} phone 
 * @returns {boolean}
 */
export const validatePhone = (phone) => {
  const re = /^[6-9]\d{9}$/;
  return re.test(phone);
};

/**
 * Validates transaction or expense amounts (positive decimal number greater than 0).
 * @param {number|string} amount 
 * @returns {boolean}
 */
export const validateAmount = (amount) => {
  const parsed = parseFloat(amount);
  return !isNaN(parsed) && parsed > 0;
};

/**
 * Validates a bank account number (usually 9 to 18 digits).
 * @param {string|number} accountNumber 
 * @returns {boolean}
 */
export const validateAccountNumber = (accountNumber) => {
  const re = /^\d{9,18}$/;
  return re.test(String(accountNumber));
};

/**
 * Validates Indian Financial System Code (IFSC).
 * Format: 4 letters, 0, 6 digits/letters (e.g. SBIN0001234)
 * @param {string} ifsc 
 * @returns {boolean}
 */
export const validateIFSC = (ifsc) => {
  const re = /^[A-Z]{4}0[A-Z0-9]{6}$/;
  return re.test(String(ifsc).toUpperCase());
};
