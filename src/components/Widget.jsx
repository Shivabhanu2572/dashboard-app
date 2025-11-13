import React from "react";
import useDashboardStore from "../store/useDashboardStore";

export default function Widget({ categoryId, widget }) {
  const removeWidget = useDashboardStore((state) => state.removeWidget);

  return (
    <div className="border p-3 rounded relative shadow-sm bg-gray-50 hover:shadow-md transition">
      <button
        onClick={() => removeWidget(categoryId, widget.id)}
        className="absolute top-1 right-2 text-red-500 hover:text-red-700"
        title="Remove Widget"
      >
        ✖
      </button>
      <h3 className="font-medium text-blue-600">{widget.title}</h3>
      <p className="text-sm text-gray-700">{widget.text}</p>
    </div>
  );
}
