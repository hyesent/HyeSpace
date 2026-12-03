import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Toast } from "./components/UI";
import { useStore } from "./context/StoreContext";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import WishlistDrawer from "./components/WishlistDrawer";
import HomePage from "./pages/HomePage";
import AccountPage from "./pages/AccountPage";
import VerifyPage from "./pages/VerifyPage";
import MeetTheDevsPage from "./pages/MeetTheDevsPage";
import DocumentationPage from "./pages/DocumentationPage";
import AppDetailPage from "./pages/AppDetailPage";
import ErrorBoundary from "./components/ErrorBoundary";

const AppShell = () => {
  const { toast, isWishlistOpen, closeWishlist } = useStore();
  const location = useLocation();
  const [search, setSearch] = useState("");
  const showBottomNav = location.pathname === "/";

  return (
    <div className={`app ${showBottomNav ? "has-bottom-nav" : ""}`}>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage search={search} />} />
          <Route path="/app/:id" element={<AppDetailPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/verify" element={<VerifyPage />} />
          <Route
            path="/meet-the-devs"
            element={
              <ErrorBoundary name="Meet the Devs page">
                <MeetTheDevsPage />
              </ErrorBoundary>
            }
          />
          <Route path="/documentation" element={<DocumentationPage />} />
        </Routes>
      </main>
      {showBottomNav && <BottomNav search={search} onSearchChange={setSearch} />}
      <WishlistDrawer isOpen={isWishlistOpen} onClose={closeWishlist} />
      <Toast message={toast.message} visible={toast.visible} />
    </div>
  );
};

const App = () => {
  return (
    <ErrorBoundary name="HyeSpace application" captureGlobal>
      <BrowserRouter>
        <StoreProvider>
          <AppShell />
        </StoreProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
