"use client";

import { useEffect, useState } from "react";
import { getOrders, createOrder, deleteOrder } from "@/services/orderService";

import { getCustomers } from "@/services/customerService";
import { getProducts } from "@/services/productService";

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    customerId: "",
    productId: "",
    quantity: 1,
  });

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const data = await getOrders();
      setOrders(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchCustomers();
    fetchProducts();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await createOrder({
        customerId: formData.customerId,
        items: [
          {
            productId: formData.productId,
            quantity: Number(formData.quantity),
          },
        ],
      });

      alert("Order created successfully");

      setFormData({
        customerId: "",
        productId: "",
        quantity: 1,
      });

      fetchOrders();
    } catch (error) {
      console.error(error);

      alert(error?.message || "Failed to create order");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this order?",
    );

    if (!confirmDelete) return;

    try {
      await deleteOrder(id);

      alert("Order deleted successfully");

      fetchOrders();
    } catch (error) {
      console.error(error);

      alert(error?.message || "Failed to delete order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Order Management</h1>

        {/* Create Order */}

        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Create Order</h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
            <select
              value={formData.customerId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  customerId: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select Customer</option>

              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.name}
                </option>
              ))}
            </select>

            <select
              value={formData.productId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  productId: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select Product</option>

              {products.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>

            <input
              type="number"
              min="1"
              placeholder="Quantity"
              value={formData.quantity}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  quantity: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
              required
            />

            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white py-3 rounded-lg"
            >
              {submitting ? "Creating..." : "Create Order"}
            </button>
          </form>
        </div>

        {/* Orders List */}

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Orders List</h2>

          {loading ? (
            <p>Loading orders...</p>
          ) : orders.length === 0 ? (
            <p>No orders found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 text-left">Customer</th>

                    <th className="p-3 text-left">Amount</th>

                    <th className="p-3 text-left">Status</th>

                    <th className="p-3 text-left">Date</th>

                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-t">
                      <td className="p-3">{order.customer?.name}</td>

                      <td className="p-3">Rs. {order.totalAmount}</td>

                      <td className="p-3">
                        <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded">
                          {order.status}
                        </span>
                      </td>

                      <td className="p-3">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>

                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleDelete(order.id)}
                          className="bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
