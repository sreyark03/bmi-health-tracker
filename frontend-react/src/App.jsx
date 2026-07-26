import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Welcome from "./pages/Welcome";
import BMI from "./pages/BMI";
import Diet from "./pages/Diet";
import History from "./pages/History";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, [pathname]);

  return null;
}

// Page transition wrapper
function PageWrapper({ children }) {
  return (
    <div className="page-wrapper">
      {children}
    </div>
  );
}

// Navbar Component
function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white",
      boxShadow: "0 2px 10px rgba(0,0,0,0.1)"
    }}>
      <div style={{ fontSize: "18px", fontWeight: "600" }}>
        👋 Welcome, {user?.username}
      </div>
      <button
        onClick={handleLogout}
        style={{
          background: "rgba(255,255,255,0.2)",
          border: "none",
          padding: "8px 20px",
          borderRadius: "8px",
          color: "white",
          cursor: "pointer",
          fontWeight: "600",
          transition: "all 0.3s ease"
        }}
        onMouseOver={(e) => e.target.style.background = "rgba(255,255,255,0.3)"}
        onMouseOut={(e) => e.target.style.background = "rgba(255,255,255,0.2)"}
      >
        Logout
      </button>
    </nav>
  );
}

function AppContent() {
  const navigate = useNavigate();

  useEffect(() => {
    // Add smooth page load animation
    document.body.style.opacity = '0';
    setTimeout(() => {
      document.body.style.transition = 'opacity 0.5s ease';
      document.body.style.opacity = '1';
    }, 100);
  }, []);

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <Routes>
        <Route 
          path="/" 
          element={
            <PageWrapper>
              <Welcome />
            </PageWrapper>
          } 
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route 
          path="/bmi" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <BMI />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/diet" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <Diet />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/history" 
          element={
            <ProtectedRoute>
              <PageWrapper>
                <History />
              </PageWrapper>
            </ProtectedRoute>
          } 
        />
        {/* 404 Page */}
        <Route 
          path="*" 
          element={
            <PageWrapper>
              <NotFound />
            </PageWrapper>
          } 
        />
      </Routes>
    </>
  );
}

// 404 Not Found Component
function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="container" style={{ textAlign: 'center' }}>
      <h1 className="title" style={{ fontSize: '72px', marginBottom: '20px' }}>404</h1>
      <p className="subtitle" style={{ fontSize: '24px', marginBottom: '30px' }}>
        Oops! Page not found
      </p>
      <p style={{ 
        color: '#64748b', 
        fontSize: '16px', 
        marginBottom: '40px',
        maxWidth: '500px',
        margin: '0 auto 40px'
      }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <button 
        className="main-btn" 
        onClick={() => navigate('/')}
        style={{ maxWidth: '300px', margin: '0 auto' }}
      >
        Go Back Home
      </button>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;