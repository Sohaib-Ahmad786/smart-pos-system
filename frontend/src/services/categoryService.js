import api from "./api";

/**
 * Get All Categories
 */
export const getCategories = async () => {
  try {
    const response = await api.get("/categories");
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch categories",
      }
    );
  }
};

/**
 * Get Single Category
 */
export const getCategoryById = async (id) => {
  try {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to fetch category",
      }
    );
  }
};

/**
 * Create Category
 */
export const createCategory = async (categoryData) => {
  try {
    const response = await api.post("/categories", categoryData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to create category",
      }
    );
  }
};

/**
 * Update Category
 */
export const updateCategory = async (id, categoryData) => {
  try {
    const response = await api.patch(`/categories/${id}`, categoryData);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to update category",
      }
    );
  }
};

/**
 * Delete Category
 */
export const deleteCategory = async (id) => {
  try {
    const response = await api.delete(`/categories/${id}`);

    return response.data;
  } catch (error) {
    throw (
      error.response?.data || {
        message: "Failed to delete category",
      }
    );
  }
};
