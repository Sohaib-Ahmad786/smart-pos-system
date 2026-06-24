"use client";

import { useEffect, useState } from "react";

import {
  getTransactions,
  createTransaction,
  deleteTransaction,
} from "@/services/transactionService";

import { getOrders } from "@/services/orderService";

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    orderId: "",
    paymentMethod: "CASH",
    paymentStatus: "PAID",
  });

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const data = await getTransactions();

      setTransactions(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load transactions");
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const data = await getOrders();

      setOrders(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchOrders();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      await createTransaction(formData);

      alert("Transaction created successfully");

      setFormData({
        orderId: "",
        paymentMethod: "CASH",
        paymentStatus: "PAID",
      });

      fetchTransactions();
    } catch (error) {
      console.error(error);

      alert(error?.message || "Failed to create transaction");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?",
    );

    if (!confirmDelete) return;

    try {
      await deleteTransaction(id);

      alert("Transaction deleted successfully");

      fetchTransactions();
    } catch (error) {
      console.error(error);

      alert(error?.message || "Failed to delete transaction");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Transaction Management</h1>

        {/* Create Transaction */}

        <div className="bg-white p-6 rounded-xl shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Create Transaction</h2>

          <form onSubmit={handleSubmit} className="grid md:grid-cols-3 gap-4">
            <select
              value={formData.orderId}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  orderId: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
              required
            >
              <option value="">Select Order</option>

              {orders.map((order) => (
                <option key={order.id} value={order.id}>
                  {order.customer?.name} - Rs.
                  {order.totalAmount}
                </option>
              ))}
            </select>

            <select
              value={formData.paymentMethod}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  paymentMethod: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
            >
              <option value="CASH">CASH</option>

              <option value="CARD">CARD</option>

              <option value="BANK_TRANSFER">BANK TRANSFER</option>
            </select>

            <select
              value={formData.paymentStatus}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  paymentStatus: e.target.value,
                })
              }
              className="border p-3 rounded-lg"
            >
              <option value="PAID">PAID</option>

              <option value="PENDING">PENDING</option>
            </select>

            <button
              type="submit"
              disabled={submitting}
              className="bg-blue-600 text-white py-3 rounded-lg"
            >
              {submitting ? "Creating..." : "Create Transaction"}
            </button>
          </form>
        </div>

        {/* Transactions List */}

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">Transactions List</h2>

          {loading ? (
            <p>Loading transactions...</p>
          ) : transactions.length === 0 ? (
            <p>No transactions found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="p-3 text-left">Order ID</th>

                    <th className="p-3 text-left">Amount</th>

                    <th className="p-3 text-left">Method</th>

                    <th className="p-3 text-left">Status</th>

                    <th className="p-3 text-left">Date</th>

                    <th className="p-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id} className="border-t">
                      <td className="p-3">{transaction.orderId}</td>

                      <td className="p-3">Rs. {transaction.amount}</td>

                      <td className="p-3">{transaction.paymentMethod}</td>

                      <td className="p-3">
                        <span
                          className={`px-3 py-1 rounded text-sm font-medium ${
                            transaction.paymentStatus === "PAID"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {transaction.paymentStatus}
                        </span>
                      </td>

                      <td className="p-3">
                        {new Date(transaction.createdAt).toLocaleDateString()}
                      </td>

                      <td className="p-3 text-center">
                        <button
                          onClick={() => handleDelete(transaction.id)}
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
