import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import DigitalDisplay from "./pages/DigitalDisplay";
import StaffConsole from "./pages/StaffConsole";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-xl font-bold text-hospital-500">
            OPD Queue — Frontend
          </div>
          <nav className="space-x-4">
            <Link
              to="/display"
              className="px-3 py-2 rounded bg-hospital-500 text-white"
            >
              Display
            </Link>
            <Link to="/staff" className="px-3 py-2 rounded border">
              Staff
            </Link>
          </nav>
        </div>
      </header>

      <main className="py-8">
        <Routes>
          <Route path="/display" element={<DigitalDisplay />} />
          <Route path="/staff" element={<StaffConsole />} />
          <Route path="/" element={<DigitalDisplay />} />
        </Routes>
      </main>
    </div>
  );
}
