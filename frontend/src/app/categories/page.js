"use client";

import { useEffect, useState } from "react";

import CategoryForm from "@/components/categories/CategoryForm";
import CategoriesTable from "@/components/categories/CategoriesTable";

import {
  getCategories,
  createCategory,
  deleteCategory,
} from "@/services/categoryService";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);

      const data = await getCategories();

      setCategories(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load categories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await createCategory(formData);

      setFormData({
        name: "",
        description: "",
      });

      await fetchCategories();

      alert("Category created successfully");
    } catch (error) {
      alert(error?.message || "Failed to create category");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmDelete) return;

    try {
      await deleteCategory(id);

      await fetchCategories();

      alert("Category deleted successfully");
    } catch (error) {
      alert(error?.message || "Failed to delete category");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Category Management</h1>

        <CategoryForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          submitting={submitting}
        />

        <CategoriesTable
          categories={categories}
          loading={loading}
          handleDelete={handleDelete}
        />
      </div>
    </div>
  );
}
