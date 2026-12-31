import { useState } from "react";
import LoadingScreen from "../components/LoadingScreen";
import NewYearIntro from "../components/NewYearIntro";
import WhatsNew from "../components/WhatsNew";
import AppGrid from "../components/AppGrid";
import ComingSoon from "../components/ComingSoon";
import Footer from "../components/Footer";

// ==================== HOME PAGE ====================

const HomePage = ({ search = "" }) => {
  const [showLoader, setShowLoader] = useState(true);
  const [showNewYearIntro, setShowNewYearIntro] = useState(false);

  return (
    <div className="home-page">
      {showLoader && (
        <LoadingScreen
          onComplete={() => {
            setShowLoader(false);
            setShowNewYearIntro(true);
          }}
        />
      )}
      {showNewYearIntro && (
        <NewYearIntro onComplete={() => setShowNewYearIntro(false)} />
      )}

      <WhatsNew limit={4} />
      <AppGrid search={search} />
      <ComingSoon />
      <Footer />
    </div>
  );
};

export default HomePage;
