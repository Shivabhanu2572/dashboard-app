import React from "react";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* 🔷 Top Navbar */}
      <header className="bg-blue-600 text-white py-4 shadow-md">
        <h1 className="text-2xl font-semibold text-center">
          🚀 Shivabhanu Dashboard
        </h1>
      </header>

      {/* 🧩 Main Dashboard Section */}
      <main className="flex-grow container mx-auto px-4 py-6">
        <Dashboard />
      </main>

      {/* ⚙️ Footer */}
      <footer className="text-center text-gray-600 py-4 border-t">
        © {new Date().getFullYear()} Shivabhanu A R — Frontend Trainee Dashboard
      </footer>
    </div>
  );
}

export default App;
