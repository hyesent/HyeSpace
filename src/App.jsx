import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/StoreContext";
import { Toast } from "./components/UI";
import { useStore } from "./context/StoreContext";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import AccountPage from "./pages/AccountPage";
import VerifyPage from "./pages/VerifyPage";
import MeetTheDevsPage from "./pages/MeetTheDevsPage";
import DocumentationPage from "./pages/DocumentationPage";
import ErrorBoundary from "./components/ErrorBoundary";

const AppShell = () => {
  const { toast } = useStore();

  return (
    <div className="app">
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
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