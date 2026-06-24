import api from "./api";

/**
 * Get All Customers
 */
export const getCustomers = async () => {
  try {
    const response = await api.get("/customers");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch customers",
      }
    );
  }
};

/**
 * Get Customer By ID
 */
export const getCustomerById = async (id) => {
  try {
    const response = await api.get(`/customers/${id}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch customer",
      }
    );
  }
};

/**
 * Create Customer
 */
export const createCustomer = async (customerData) => {
  try {
    const response = await api.post("/customers", customerData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to create customer",
      }
    );
  }
};

/**
 * Update Customer
 */
export const updateCustomer = async (id, customerData) => {
  try {
    const response = await api.patch(`/customers/${id}`, customerData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to update customer",
      }
    );
  }
};

/**
 * Delete Customer
 */
export const deleteCustomer = async (id) => {
  try {
    const response = await api.delete(`/customers/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to delete customer",
      }
    );
  }
};
