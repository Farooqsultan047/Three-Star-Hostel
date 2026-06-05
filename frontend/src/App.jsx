import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";

import Navbar from "./components/common/Navbar";
import WhatsAppButton from "./components/common/WhatsAppButton";
import Home from "./pages/Home";
import About from "./pages/About";
import RoomGallery from "./pages/RoomGallery";
import Facilities from "./pages/Facilities";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Footer from "./components/common/Footer";
import Fees from "./pages/fees";
import Students from "./pages/Students";
import Complaint from "./pages/Complaint";
import Room from "./pages/Room";
import ProtectedRoute from "./routes/ProtectedRoute";


function Layout() {

  const location = useLocation();

  // 👉 Navbar hide on login/register
  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>

        {/* Default → login */}
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected */}
        <Route path="/home" element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } />

        <Route path="/about" element={
          <ProtectedRoute>
            <About />
          </ProtectedRoute>
        } />

        
    <Route path="/room" element={
          <ProtectedRoute>
            <Room />
          </ProtectedRoute>
        } />


        <Route path="/roomGallery" element={
          <ProtectedRoute>
            <RoomGallery />
          </ProtectedRoute>
        } />

        <Route path="/facilities" element={
          <ProtectedRoute>
            <Facilities />
          </ProtectedRoute>
        } />
<Route path="/student" element={
          <ProtectedRoute>
            <Students />
          </ProtectedRoute>
        } />
<Route
  path="/fees"
  element={
    <ProtectedRoute>
      <Fees />
    </ProtectedRoute>
  }
/>
<Route
  path="/complaints"
  element={
    <ProtectedRoute>
      <Complaint />
    </ProtectedRoute>
  }
/>
        <Route path="/contact" element={
          <ProtectedRoute>
            <Contact />
          </ProtectedRoute>
        } />

      </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
      <WhatsAppButton />
      <Footer />
    </BrowserRouter>
    
  );
}