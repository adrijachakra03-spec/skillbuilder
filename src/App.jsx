import Hero from "./components/Hero";
import PressurePossibility from "./components/PressurePossibility";
import MaharashtraMap from "./components/MaharashtraMap";
import CareerDirection from "./components/CareerDirection";
import MarketHorizon from "./components/MarketHorizon";
import ProfileButton from "./components/ProfileButton";

function App() {
  return (
    <div className="app">

      <div className="ambient ambient-warm" />
      <div className="ambient ambient-cool" />
      <div className="grain" />

      {/* PROFILE */}
      <ProfileButton />

      <main>
        <Hero />

        <PressurePossibility />

        <MaharashtraMap />

        <CareerDirection />

        <MarketHorizon />
      </main>

    </div>
  );
}

export default App;