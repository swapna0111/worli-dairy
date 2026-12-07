
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Login
import Login from "./pages/auth/login";

// Consumer
import Home from "./pages/consumer/Home";
import Products from "./pages/consumer/Products";
import Subscription from "./pages/consumer/Subscription";
import DeliverySettings from "./pages/consumer/DeliverySettings";
import Wallet from "./pages/consumer/Wallet";
import DeliveryCalendar from "./pages/consumer/DeliveryCalendar";
import DeliveryInstructions from "./pages/consumer/DeliveryInstructions";
import ConsumerLayout from "./components/layout/ConsumerLayout";

// Rider
import RiderDashboard from "./pages/rider/RiderDashboard";
import RiderDeliveries from "./pages/rider/RiderDeliveries";
import SyncStatus from "./pages/rider/SyncStatus";
import RiderLayout from "./components/layout/RiderLayout";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
import AdminCustomers from "./pages/admin/AdminCustomers";
import AdminRiders from "./pages/admin/AdminRiders";
import AdminLayout from "./components/layout/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Consumer Routes */}
        <Route path="/consumer" element={<ConsumerLayout />}>
          <Route path="dashboard" element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="delivery-settings" element={<DeliverySettings />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="delivery-calendar" element={<DeliveryCalendar />} />
          <Route path="delivery-instructions" element={<DeliveryInstructions />} />
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* Rider Routes */}
        <Route path="/rider" element={<RiderLayout />}>
          <Route path="dashboard" element={<RiderDashboard />} />
          <Route path="deliveries" element={<RiderDeliveries />} />
          <Route path="sync" element={<SyncStatus />} />
          <Route index element={<Navigate to="dashboard" replace />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="riders" element={<AdminRiders />} />
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

        {/* Fallback */}
        <Route path="/consumer/*" element={<Navigate to="/consumer/dashboard" replace />} />
        <Route path="/rider/*" element={<Navigate to="/rider/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
