import { Toaster } from "react-hot-toast";
import { Link, Routes, Route } from "react-router-dom";
import Lab1 from "./labs/Lab1";
import Lab2 from "./labs/Lab2";
import Lab3 from "./labs/Lab3";
import Lab4 from "./labs/Lab4";
import Lab5 from "./labs/Lab5";
import Lab6 from "./labs/Lab6";
function Home() {
  return (
    <div className="max-w-6xl mx-auto mt-10 px-4 text-center">
      <h1 className="text-4xl font-bold mb-4">
        Chào mừng đến với WEB2091
      </h1>
    </div>
  );
}
function App() {
  return (
    <>
      <nav className="bg-blue-600 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="#" className="text-xl font-semibold">
            <strong>WEB2091 App</strong>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="#" className="hover:text-gray-200">
              Trang chủ
            </Link>
            <Link to="/list" className="hover:text-gray-200">
              Danh sách
            </Link>
            <Link to="/add" className="hover:text-gray-200">
              Thêm mới
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <Link to="#" className="hover:text-gray-200">
              Đăng nhập
            </Link>
            <Link to="#" className="hover:text-gray-200">
              Đăng ký
            </Link>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT */}
     <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lab1" element={<Lab1 />} />
        <Route path="/lab2" element={<Lab2 />} />
        <Route path="/lab3" element={<Lab3 />} />
        <Route path="/lab4" element={<Lab4 />} />
        <Route path="/lab5" element={<Lab5 />} />
        <Route path="/lab6" element={<Lab6 />} />
      </Routes>

      <Toaster />
    </>
  );
}

export default App;
