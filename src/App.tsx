import { Suspense, useState } from "react";
import NeuralExperience from "./features/neural-experience/NeuralExperience";
import IntroOverlay from "./features/neural-experience/components/IntroOverlay";

export default function App() {
  const [started, setStarted] = useState(false);

  return (
    <main className="app-shell">
      <Suspense fallback={<div className="loading-screen">Avvio motore neurale…</div>}>
        <NeuralExperience onInteraction={() => setStarted(true)} />
      </Suspense>

      <IntroOverlay started={started} />
    </main>
  );
}
