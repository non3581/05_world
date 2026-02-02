import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import DetailPage from "./pages/DetailPage"; // เดี๋ยวเราจะสร้างไฟล์นี้
import { useState, useEffect } from "react";
function App() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  console.log(isDark)

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-app-bg text-text-main transition-colors">
        <nav className="bg-[--color-card-bg] shadow-md p-4 transition-colors">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold">🌍 World Explorer</h1>
            <button
              onClick={() => setIsDark(!isDark)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600"
            >
              {isDark ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/country/:code" element={<DetailPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
