import { Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollToTop from "./components/ScrollToTop";
import Seo from "./components/Seo";
import Home from "./pages/Home";
import UnitPage from "./pages/UnitPage";

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Seo />
      <Header />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:slug" element={<UnitPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
