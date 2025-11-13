import React from "react";
import Widget from "./Widget";
import AddWidgetForm from "./AddWidgetForm";

export default function Category({ category }) {
  return (
    <div className="border rounded-lg p-4 mb-6 shadow-sm bg-white">
      <h2 className="text-lg font-semibold mb-3 text-gray-800">
        {category.name}
      </h2>
      <AddWidgetForm categoryId={category.id} />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mt-3">
        {category.widgets.map((w) => (
          <Widget key={w.id} categoryId={category.id} widget={w} />
        ))}
      </div>
    </div>
  );
}
