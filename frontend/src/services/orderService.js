import api from "./api";

/**
 * Get All Orders
 */
export const getOrders = async () => {
  try {
    const response = await api.get("/orders");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch orders",
      }
    );
  }
};

/**
 * Get Order By ID
 */
export const getOrderById = async (id) => {
  try {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch order",
      }
    );
  }
};

/**
 * Create Order
 */
export const createOrder = async (orderData) => {
  try {
    const response = await api.post("/orders", orderData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to create order",
      }
    );
  }
};

/**
 * Update Order
 */
export const updateOrder = async (id, orderData) => {
  try {
    const response = await api.patch(`/orders/${id}`, orderData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to update order",
      }
    );
  }
};

/**
 * Delete Order
 */
export const deleteOrder = async (id) => {
  try {
    const response = await api.delete(`/orders/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to delete order",
      }
    );
  }
};
