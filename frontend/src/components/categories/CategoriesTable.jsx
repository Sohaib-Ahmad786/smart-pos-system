"use client";

export default function CategoriesTable({ categories, loading, handleDelete }) {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        {" "}
        <p className="text-gray-500">Loading categories... </p>{" "}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-6">
        {" "}
        <p className="text-gray-500">No categories found. </p>{" "}
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {" "}
      <h2 className="text-xl font-semibold mb-4">Categories List </h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left font-semibold">Name</th>

              <th className="p-3 text-left font-semibold">Description</th>

              <th className="p-3 text-left font-semibold">Created At</th>

              <th className="p-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr
                key={category.id}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="p-3">{category.name}</td>

                <td className="p-3">{category.description || "-"}</td>

                <td className="p-3">
                  {new Date(category.createdAt).toLocaleDateString()}
                </td>

                <td className="p-3 text-center">
                  <button
                    onClick={() => handleDelete(category.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
