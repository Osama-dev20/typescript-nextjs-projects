import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Search from "./pages/Search.jsx";
import MyBooks from "./pages/MyBooks.jsx";

export default function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="ml-40 min-w-0 flex-1 p-8 md:px-16 md:py-16">
        <Routes>
          <Route path="/" element={<MyBooks />} />
          <Route path="/search" element={<Search />} />
          <Route path="/goals" element={<h1>Goals</h1>} />
          <Route path="/statistics" element={<h1>Statistics</h1>} />
        </Routes>
      </main>
    </div>
  );
}