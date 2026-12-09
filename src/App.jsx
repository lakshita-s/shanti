import { useRef, useState } from "react";
import MapView from "./views/MapView.jsx";
import ComicView from "./views/ComicView.jsx";
import WorldView from "./views/WorldView.jsx";

const natureAudioSrc = `${import.meta.env.BASE_URL}nature.mp3`;

export default function App() {
  // top-level route-like state
  const [page, setPage] = useState("map");
  // audio begins upon first user interaction.
  const [hasStartedNatureAudio, setHasStartedNatureAudio] = useState(false);
  const natureAudioRef = useRef(null);

  function navigate(next) {
    setPage(next);
    // keep transitions consistent: always start each view at the top.
    window.scrollTo(0, 0);
  }

  // map hotspot click starts audio + navigates to comic
  async function handleMapEnter() {
    if (!hasStartedNatureAudio && natureAudioRef.current) {
      try {
        natureAudioRef.current.volume = 0.6;
        await natureAudioRef.current.play();
        setHasStartedNatureAudio(true);
      } catch {
      }
    }

    navigate("comic");
  }

  return (
    <>
      <audio
        ref={natureAudioRef}
        src={natureAudioSrc}
        loop
        preload="auto"
        // hidden player: controlled entirely through React events/state.
        aria-hidden="true"
      />
      {page !== "map" && (
        <header className="topbar">
          <div className="wordmark-wrap">
            <span className="wordmark" tabIndex={0}>
              shanti
            </span>

            <div className="wordmark-definition">
              <h2 lang="sa">शांति</h2>
              <span>shanti ; /ˈSHän(t)ē/</span>

              <p>
                A Sanskrit term meaning "peace", representing threefold balance
                in body, mind and spirit. It points to a deep state of inner
                stillness and harmony.
              </p>
            </div>
          </div>

          <button onClick={() => navigate("map")}>← Back to map</button>

          {page !== "world" && (
            <button onClick={() => navigate("world")}>
              Learn more about this world ↗
            </button>
          )}

          {page !== "comic" && (
            <button onClick={() => navigate("comic")}>
              ← Back to story
            </button>
          )}
        </header>
      )}
      <main>
        {page === "map" && <MapView onEnter={handleMapEnter} />}
        {page === "comic" && <ComicView />}
        {page === "world" && <WorldView />}
      </main>
    </>
  );
}
