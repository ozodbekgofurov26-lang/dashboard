import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Billing from "./pages/Billing";
import Rtl from "./pages/Rtl";
import Tables from "./pages/Tables";
import Signing from "./pages/Signing";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />
        <div className="main">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="signing" element={<Signing />} />
            <Route path="signup" element={<Signup />} />
            <Route path="profile" element={<Profile />} />
            <Route path="tables" element={<Tables />} />
            <Route path="billing" element={<Billing />} />
            <Route path="rtl" element={<Rtl />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
export default App;
