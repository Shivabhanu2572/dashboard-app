import React, { useEffect, useState } from "react";
import useDashboardStore from "../store/useDashboardStore";
import Category from "./Category";
import data from "../data/dashboard.json";

export default function Dashboard() {
  const { categories, setCategories } = useDashboardStore();
  const [search, setSearch] = useState("");

  // Load categories from JSON once
  useEffect(() => {
    setCategories(data.categories);
  }, [setCategories]);

  // Filter widgets based on search input
  const filtered = categories.map((cat) => ({
    ...cat,
    widgets: cat.widgets.filter((w) =>
      w.title.toLowerCase().includes(search.toLowerCase())
    ),
  }));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-center">📊 Dashboard</h1>

      <input
        type="text"
        placeholder="🔍 Search widgets..."
        className="border px-3 py-2 mb-6 w-full rounded-md"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((cat) => (
        <Category key={cat.id} category={cat} />
      ))}
    </div>
  );
}
