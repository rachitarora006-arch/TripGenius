/* ============================================================
   TripGenius — Configuration & Constants
   ============================================================
   SETUP: Copy this file as config.js and add your Gemini API key.
   ============================================================ */

const CONFIG = {
  // API
  API_URL: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
  API_KEY_STORAGE: 'tripgenius_api_key',
  DEFAULT_API_KEY: '', // <-- Paste your Google Gemini API key here (get one free at https://aistudio.google.com/app/apikey)

  // Currency options
  CURRENCIES: [
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'AUD', symbol: 'A$', name: 'Australian Dollar' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
    { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar' },
    { code: 'AED', symbol: 'د.إ', name: 'UAE Dirham' },
    { code: 'THB', symbol: '฿', name: 'Thai Baht' },
  ],

  // Default values
  DEFAULT_CURRENCY: 'INR',

  // Local Storage Keys
  STORAGE_KEYS: {
    apiKey: 'tripgenius_api_key',
    currency: 'tripgenius_currency',
    lastTrip: 'tripgenius_last_trip',
  },
};

/**
 * Get the API key — uses localStorage first, then falls back to hardcoded default
 * @returns {string|null}
 */
function getApiKey() {
  try {
    return localStorage.getItem(CONFIG.STORAGE_KEYS.apiKey) || CONFIG.DEFAULT_API_KEY || null;
  } catch (e) {
    return CONFIG.DEFAULT_API_KEY || null;
  }
}

/**
 * Save API key to localStorage
 * @param {string} key
 */
function saveApiKey(key) {
  try {
    localStorage.setItem(CONFIG.STORAGE_KEYS.apiKey, key.trim());
  } catch (e) {
    console.warn('localStorage not available for saving API key');
  }
}

/**
 * Get the selected currency
 * @returns {object} Currency object with code, symbol, name
 */
function getSelectedCurrency() {
  let code = CONFIG.DEFAULT_CURRENCY;
  try {
    code = localStorage.getItem(CONFIG.STORAGE_KEYS.currency) || CONFIG.DEFAULT_CURRENCY;
  } catch (e) {}
  return CONFIG.CURRENCIES.find(c => c.code === code) || CONFIG.CURRENCIES[0];
}

/**
 * Save currency preference
 * @param {string} code
 */
function saveCurrency(code) {
  try {
    localStorage.setItem(CONFIG.STORAGE_KEYS.currency, code);
  } catch (e) {}
}

/**
 * Format a number for display in the selected locale
 * @param {number} value
 * @returns {string}
 */
function formatNumber(value) {
  const currency = getSelectedCurrency();
  if (currency.code === 'INR') {
    return Number(value).toLocaleString('en-IN');
  }
  return Number(value).toLocaleString('en-US');
}

/**
 * Format a money amount with currency symbol
 * @param {number} value
 * @returns {string}
 */
function formatMoney(value) {
  const currency = getSelectedCurrency();
  return currency.symbol + formatNumber(value);
}

/**
 * Calculate percentage (capped at 100)
 * @param {number} value
 * @param {number} total
 * @returns {number}
 */
function calcPercent(value, total) {
  return Math.min(100, Math.round((value / (total || 1)) * 100));
}
