"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Categories", path: "/categories" },
    { name: "Products", path: "/products" },
    { name: "Customers", path: "/customers" },
    { name: "Orders", path: "/orders" },
    { name: "Transactions", path: "/transactions" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.replace("/login");
  };

  return (
    <aside className="w-64 h-screen bg-slate-900 text-white shadow-lg flex flex-col overflow-y-auto">
      {/* Header */}{" "}
      <div className="p-6 border-b border-slate-700">
        {" "}
        <h1 className="text-2xl font-bold">POS System</h1>{" "}
        <p className="text-sm text-slate-400 mt-1">Admin Panel </p>{" "}
      </div>
      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
                  pathname === item.path
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {/* Logout */}
      <div className="p-4 border-t border-slate-700">
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 hover:bg-red-700 transition-all duration-200 text-white py-3 rounded-lg font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
