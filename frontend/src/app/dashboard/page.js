"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";

import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import { getCustomers } from "@/services/customerService";
import { getOrders } from "@/services/orderService";
import { getTransactions } from "@/services/transactionService";

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    customers: 0,
    orders: 0,
    transactions: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);

      const [products, categories, customers, orders, transactions] =
        await Promise.all([
          getProducts(),
          getCategories(),
          getCustomers(),
          getOrders(),
          getTransactions(),
        ]);

      setStats({
        products: products.length,
        categories: categories.length,
        customers: customers.length,
        orders: orders.length,
        transactions: transactions.length,
      });
    } catch (error) {
      console.error("Dashboard Error:", error);

      if (error?.response?.status === 401 || error?.response?.status === 403) {
        logout();
        window.location.href = "/login";
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();

    localStorage.removeItem("token");

    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-8">
        {/* Dashboard Stats */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Products</h3>
            <p className="text-3xl font-bold mt-2 text-blue-600">
              {loading ? "..." : stats.products}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Categories</h3>
            <p className="text-3xl font-bold mt-2 text-green-600">
              {loading ? "..." : stats.categories}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Customers</h3>
            <p className="text-3xl font-bold mt-2 text-purple-600">
              {loading ? "..." : stats.customers}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Orders</h3>
            <p className="text-3xl font-bold mt-2 text-orange-600">
              {loading ? "..." : stats.orders}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500">Transactions</h3>
            <p className="text-3xl font-bold mt-2 text-red-600">
              {loading ? "..." : stats.transactions}
            </p>
          </div>
        </div>

        {/* Quick Navigation */}

        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5">Quick Access</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              onClick={() => router.push("/products")}
              className="cursor-pointer bg-blue-600 text-white p-6 rounded-xl shadow hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">Products</h3>
              <p className="mt-2 text-sm">Manage all products</p>
            </div>

            <div
              onClick={() => router.push("/categories")}
              className="cursor-pointer bg-green-600 text-white p-6 rounded-xl shadow hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">Categories</h3>
              <p className="mt-2 text-sm">Manage categories</p>
            </div>

            <div
              onClick={() => router.push("/customers")}
              className="cursor-pointer bg-purple-600 text-white p-6 rounded-xl shadow hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">Customers</h3>
              <p className="mt-2 text-sm">Manage customers</p>
            </div>

            <div
              onClick={() => router.push("/orders")}
              className="cursor-pointer bg-orange-600 text-white p-6 rounded-xl shadow hover:scale-105 transition"
            >
              <h3 className="text-xl font-semibold">Orders</h3>
              <p className="mt-2 text-sm">Manage orders</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}

        <div className="bg-white rounded-xl shadow mt-10 p-6">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>

          <p className="text-gray-500">No recent activity available.</p>
        </div>
      </div>
    </div>
  );
}
