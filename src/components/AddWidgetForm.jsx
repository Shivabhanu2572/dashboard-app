import React, { useState } from "react";
import useDashboardStore from "../store/useDashboardStore";

export default function AddWidgetForm({ categoryId }) {
  const addWidget = useDashboardStore((state) => state.addWidget);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (!name.trim()) return alert("Enter widget name");
    const newWidget = {
      id: Date.now(),
      title: name,
      text,
    };
    addWidget(categoryId, newWidget);
    setName("");
    setText("");
  };

  return (
    <div className="flex flex-col sm:flex-row gap-2 mb-3">
      <input
        type="text"
        placeholder="Widget Name"
        className="border px-2 py-1 rounded flex-1"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Widget Text"
        className="border px-2 py-1 rounded flex-1"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={handleAdd}
        className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
      >
        + Add
      </button>
    </div>
  );
}
