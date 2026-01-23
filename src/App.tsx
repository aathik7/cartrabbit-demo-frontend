import { Routes, Route } from "react-router-dom";
import BookingPage from "./pages/BookingPage";
import AdminAvailabilityPage from "./pages/AdminAvailabilityPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<BookingPage />} />
      <Route path="/admin/slots" element={<AdminAvailabilityPage />} />
    </Routes>
  );
}
