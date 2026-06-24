"use client";

export default function CategoryForm({
  formData,
  handleChange,
  handleSubmit,
  submitting,
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8">
      {" "}
      <h2 className="text-xl font-semibold mb-4">Create Category </h2>
      <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
        <input
          type="text"
          name="name"
          placeholder="Category Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="border rounded-lg p-3"
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
        >
          {submitting ? "Creating..." : "Create Category"}
        </button>
      </form>
    </div>
  );
}
