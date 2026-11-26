import { useEffect } from "react"
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"
import { Navbar } from "./components/Navbar"
import { Footer } from "./components/Footer"
import { HomePage } from "./pages/HomePage"
import { RequestPage } from "./pages/RequestPage"
import { PortalPage } from "./pages/PortalPage"
import { ReviewsPage } from "./pages/ReviewsPage"
import { AboutPage } from "./pages/AboutPage"
import { AdminPage } from "./pages/AdminPage"
/*
 * Route map (phased rollout):
 *   /        → HomePage     (Phase 1)
 *   /request → RequestPage  (Phase 2 — multi-step sourcing request)
 *   /portal  → PortalPage   (Phase 3 — inbox, quotes, order tracking)
 *   /reviews → ReviewsPage  (full client feedback collection)
 *   /about   → AboutPage    (the sourcing service explained)
 */

/** Scrolls to top on route change; resolves #anchors after React mounts. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: "smooth" })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="min-h-screen bg-base font-body text-ink">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/request" element={<RequestPage />} />
          <Route path="/portal" element={<PortalPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/admin" element={<AdminPage />} />

        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
