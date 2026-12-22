
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import About from "./pages/About";
import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Packages from "./pages/Packages";
import Favorites from "./pages/Favorites";
import DestinationDetails from "./pages/DestinationDetails";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/destinations" element={<Destinations />} />

        <Route
          path="/destination/:id"
          element={<DestinationDetails />}
        />

        <Route path="/packages" element={<Packages />} />

        <Route path="/favorites" element={<Favorites />} />

        <Route path="/booking/:id" element={<Booking />} />

        <Route path="/my-bookings" element={<MyBookings />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />

        <Route path="*" element={<NotFound />} />

        <Route
          path="*"
          element={<h2>404 - Page Not Found</h2>}
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
