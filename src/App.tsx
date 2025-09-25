import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Weather from "./pages/Weather";
import Wardrobe from "./pages/Wardrobe";
import NotFound from "./pages/NotFound";
import InstallPrompt from "./components/InstallPrompt";
import LightRays from "./components/LightRays";

function App() {
  return (
    <Router>
      {/* Fond global animé LightRays */}
      <LightRays
        raysOrigin="top-center"
        raysColor="#ffd966"       // couleur soleil plus jaune
        raysSpeed={2.0}
        lightSpread={1.0}
        rayLength={1.5}
        pulsating={true}
        followMouse={true}
        mouseInfluence={0.2}
        noiseAmount={0.2}
        distortion={0.08}
        fadeDistance={1.0}
        saturation={1.2}
        className="lightrays-container" // <- ici la classe Tailwind
      />

      {/* Contenu principal */}
      <div className="relative z-10 min-h-screen">
        <InstallPrompt />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/weather" element={<Weather />} />
          <Route path="/wardrobe" element={<Wardrobe />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
