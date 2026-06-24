import api from "./api";

/**
 * Get All Transactions
 */
export const getTransactions = async () => {
  try {
    const response = await api.get("/transactions");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch transactions",
      }
    );
  }
};

/**
 * Get Transaction By ID
 */
export const getTransactionById = async (id) => {
  try {
    const response = await api.get(`/transactions/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch transaction",
      }
    );
  }
};

/**
 * Create Transaction
 */
export const createTransaction = async (transactionData) => {
  try {
    const response = await api.post("/transactions", transactionData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to create transaction",
      }
    );
  }
};

/**
 * Delete Transaction
 */
export const deleteTransaction = async (id) => {
  try {
    const response = await api.delete(`/transactions/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to delete transaction",
      }
    );
  }
};
