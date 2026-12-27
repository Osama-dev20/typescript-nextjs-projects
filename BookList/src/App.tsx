import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";

export default function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="min-w-0 flex-1 p-8 md:px-16 md:py-28">
        <Routes>
          <Route path="/" element={<h1 className="text-4xl font-bold">My books</h1>} />

        </Routes>
      </main>
    </div>
  );
}