import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

// Main pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import Projects from "./pages/Projects";
import Domain from "./pages/Domain";
import Hosting from "./pages/Hosting";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import UserAccount from "./pages/UserAccount";
import WebProjects from "./pages/WebProjects";
import MobileProjects from "./pages/MobileProjects";
import AIProjects from "./pages/AIProjects";
import Gallery from "./components/Gallery";
import Footer from "./pages/Footer";
import ScrollToTopButton from "./components/ScrollToButton";

// SearchResults in Navbar
import SearchResults from "./components/SearchResults";

// Course-related
import CourseSection from "./components/CourseSection";
import CourseDetail from "./components/CourseDetail";
import LoginCoursePage from "./pages/LoginCoursePage";
import LoginCourseDetails from "./components/LoginCourseDetails";
import CheckoutEnroll from "./components/CheckoutEnroll";

// Dashboard Layout
import DashboardLayout from "./Layout/DashboardLayout";
import DashboardHome from "./pages/DashboardHome";
import CoursesPage from "./pages/CoursesPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import UsersPage from "./pages/UsersPage";
import SettingsPage from "./pages/SettingsPage";
import PaymentPage from "./components/PaymentPage";

// New Dashboard Pages
import Assignments from "./pages/Assignments";
import Notifications from "./pages/Notifications";

// Bootstrap
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("loggedInUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <>
      <Navbar user={user} setUser={setUser} />
      
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/web" element={<WebProjects />} />
        <Route path="/projects/mobile" element={<MobileProjects />} />
        <Route path="/projects/ai" element={<AIProjects />} />
        <Route path="/domain" element={<Domain />} />
        <Route path="/hosting" element={<Hosting />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/useraccount" element={<UserAccount />} />

        {/* Search results */}
        <Route path="/search" element={<SearchResults />} />

        {/* Course Section (Main) */}
        <Route path="/courses" element={<CourseSection />} />
        <Route path="/courses/:courseId" element={<CourseDetail />} />

        {/* Checkout */}
        <Route path="/checkout/:courseId" element={<CheckoutEnroll />} />

        {/* Dashboard Routes */}
        <Route path="/dashboard/*" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="courses/*" element={<CoursesPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="payment/:courseId" element={<PaymentPage />} />

          {/* Dashboard Assignments & Notifications */}
          <Route path="Assignments" element={<Assignments />} />
          <Route path="Notifications" element={<Notifications />} />

          {/* Dashboard-specific Course Pages */}
          <Route path="LoginCoursePage" element={<LoginCoursePage />} />
          <Route
            path="LoginCoursePage/:courseId"
            element={<LoginCourseDetails />}
          />
        </Route>
      </Routes>

      <ScrollToTopButton />
      <Footer />
    </>
  );
}

export default App;
