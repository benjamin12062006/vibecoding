import LandingPage from "./LandingPage";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./admin/AdminDashboard";
import DonorDetails from "./admin/DonorDetails";
import AdminLogin from "./admin/AdminLogin";
import Statistics from "./admin/Statistics";
import UpdateQRPage from "./admin/UpdateQRPage";
import { RedirectToSignIn, SignedIn, SignedOut } from "@clerk/clerk-react";
import DonationsDashboard from "./donations/DonationsDashboard";

function App() {
  return (
    <Router>
      <Routes>
        {/* sin autentificarse */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/donante" element={<DonationsDashboard />} />

        {/* las que son despues de autentificarse */}
        <Route
          path="/admin"
          element={
            <SignedIn>
              <AdminDashboard />
            </SignedIn>
          }
        />
        <Route
          path="/admin/donor-details/:id"
          element={
            <SignedIn>
              <DonorDetails />
            </SignedIn>
          }
        />
        <Route
          path="/admin/statistics"
          element={
            <SignedIn>
              <Statistics />
            </SignedIn>
          }
        />
        <Route
          path="/admin/update-qr"
          element={
            <SignedIn>
              <UpdateQRPage />
            </SignedIn>
          }
        />
        <Route
          path="*"
          element={
            <SignedOut>
              <RedirectToSignIn />
            </SignedOut>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
