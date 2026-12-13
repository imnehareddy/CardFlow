
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ApplyCard from "./pages/ApplyCard";
import ApplicationResult from "./pages/ApplicationResult";
import Dashboard from "./pages/Dashboard";
import ActivateCard from "./pages/ActivateCard";
import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Pages */}
        <Route element={<ProtectedRoute />}>
          <Route path="/apply" element={<ApplyCard />} />
          <Route path="/result" element={<ApplicationResult />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/activate/:cardId" element={<ActivateCard />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
