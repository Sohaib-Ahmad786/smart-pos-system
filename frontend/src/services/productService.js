import api from "./api";

/**
 * Get All Products
 */
export const getProducts = async () => {
  try {
    const response = await api.get("/products");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch products",
      }
    );
  }
};

/**
 * Get Product By Id
 */
export const getProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch product",
      }
    );
  }
};

/**
 * Create Product
 */
export const createProduct = async (productData) => {
  try {
    const response = await api.post("/products", productData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to create product",
      }
    );
  }
};

/**
 * Update Product
 */
export const updateProduct = async (id, productData) => {
  try {
    const response = await api.patch(`/products/${id}`, productData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to update product",
      }
    );
  }
};

/**
 * Delete Product
 */
export const deleteProduct = async (id) => {
  try {
    const response = await api.delete(`/products/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to delete product",
      }
    );
  }
};
