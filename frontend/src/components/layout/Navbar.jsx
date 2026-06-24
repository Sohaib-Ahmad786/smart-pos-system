"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar({ setSidebarOpen }) {
  const router = useRouter();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    router.replace("/login");
  };

  return (
    <header className="bg-white shadow-sm border-b h-20 flex items-center justify-between px-4 md:px-6">
      {/* Left Side */}{" "}
      <div className="flex items-center gap-4">
        {/* Mobile Hamburger */}
        <button
          onClick={() => setSidebarOpen?.(true)}
          className="md:hidden text-slate-700 text-2xl font-bold"
        >
          ☰{" "}
        </button>
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-800">
            Point of Sale System
          </h1>

          <p className="text-xs md:text-sm text-slate-500">
            Inventory & Sales Management
          </p>
        </div>
      </div>
      {/* Right Side */}
      <div className="flex items-center gap-3 md:gap-4">
        <div className="text-right hidden sm:block">
          <h3 className="font-semibold text-slate-800">
            {user?.name || "Admin"}
          </h3>

          <p className="text-sm text-slate-500">
            {user?.email || "admin@example.com"}
          </p>
        </div>

        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
          {user?.name ? user.name.charAt(0).toUpperCase() : "A"}
        </div>
      </div>
    </header>
  );
}
