
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/login";
import Home from "./pages/consumer/Home";
import Products from "./pages/consumer/Products";
import Subscription from "./pages/consumer/Subscription";
import DeliverySettings from "./pages/consumer/DeliverySettings";
import ConsumerLayout from "./components/layout/ConsumerLayout";
import Wallet from "./pages/consumer/Wallet";
import DeliveryCalendar from "./pages/consumer/DeliveryCalendar";
import DeliveryInstructions from "./pages/consumer/DeliveryInstructions";
import RiderDashboard from "./pages/rider/RiderDashboard";
import RiderDeliveries from "./pages/rider/RiderDeliveries";
import SyncStatus from "./pages/rider/SyncStatus";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminProducts from "./pages/admin/AdminProducts";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Login />} />

        <Route path="/consumer" element={<ConsumerLayout />}>
          <Route
            path="dashboard"
            element={<Home />}
          />
          <Route
            path="products"
            element={<Products />}
          />
          <Route
            path="subscription"
            element={<Subscription />}
          />
          <Route
            path="delivery-settings"
            element={<DeliverySettings />}
          />
          <Route
            path="wallet"
            element={<Wallet />}
          />
          <Route
            path="delivery-calendar"
            element={<DeliveryCalendar />}
          />
          <Route
            path="delivery-instructions"
            element={<DeliveryInstructions />}
          />
        </Route>
        <Route
          path="/rider/dashboard"
          element={<RiderDashboard />}
        />

        <Route
          path="/rider/deliveries"
          element={<RiderDeliveries />}
        />

        <Route
          path="/rider/*"
          element={<Navigate to="/rider/dashboard" replace />}
        />
        <Route
          path="/rider/sync"
          element={<SyncStatus />}
        />
        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />
        <Route
          path="/admin/products"
          element={<AdminProducts />}
        />
        <Route
          path="/consumer/*"
          element={<Navigate to="/consumer/dashboard" replace />}
        />
        <Route
          path="*"
          element={<Navigate to="/consumer/dashboard" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
