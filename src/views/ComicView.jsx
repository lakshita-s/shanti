import { useState } from "react";
import AnimatedPanel from "../components/AnimatedPanel.jsx";
import BookView from "./BookView.jsx";

const assets = `${import.meta.env.BASE_URL}panels/`;

export default function ComicView() {
  // two reading experiences: a vertical scroll and a paged book mode.
  const [mode, setMode] = useState("scroll");
  const [spread, setSpread] = useState(0);

  return (
    <section className="comic">
      <h1>A day in the life</h1>
      <p className="story-hint">
        {mode === "scroll"
          ? "Hover over a panel to immersive yourself in this world."
          : "Turn the pages at your own pace."}
      </p>
      <div className="reading-mode" role="group" aria-label="reading mode">
        {["scroll", "book"].map((option) => (
          <button
            key={option}
            aria-pressed={mode === option}
            onClick={() => setMode(option)}
          >
            {option}
          </button>
        ))}
      </div>
      {mode === "scroll" ? (
        <>
          {/* scroll mode: panels arranged in rows, motion only on hover. */}
          <div
            className="comic-row"
            style={{ gridTemplateColumns: "0.600fr 1.432fr" }}
          >
            <AnimatedPanel alt="sun" src={assets + "sun.mp4"} />
            <AnimatedPanel
              alt="bird opens window, a girl wakes up"
              src={assets + "waking.mp4"}
            />
          </div>

          <div
            className="comic-row"
            style={{ gridTemplateColumns: "1.432fr 0.959fr" }}
          >
            <AnimatedPanel alt="a house" src={assets + "home.mp4"} />
            <AnimatedPanel alt="tiger" src={assets + "tiger.mp4"} />
          </div>

          <div
            className="comic-row"
            style={{ gridTemplateColumns: "0.600fr 1.432fr" }}
          >
            <AnimatedPanel alt="house" src={assets + "beans.mp4"} />
            <AnimatedPanel
              alt="distributing chai to community"
              src={assets + "chai.mp4"}
            />
          </div>

          <div
            className="comic-row"
            style={{ gridTemplateColumns: "1.595fr 1.434fr" }}
          >
            <AnimatedPanel alt="Carrots" src={assets + "carrots.mp4"} />
            <AnimatedPanel alt="Harvest" src={assets + "harvest.mp4"} />
          </div>

          <div
            className="comic-row"
            style={{ gridTemplateColumns: "1.430fr 0.518fr" }}
          >
            <AnimatedPanel
              alt="cattle grazing freely"
              src={assets + "cattle.mp4"}
            />
            <AnimatedPanel alt="fish swimming" src={assets + "fishies.mp4"} />
          </div>

          <div
            className="comic-row"
            style={{ gridTemplateColumns: "0.580fr 1.432fr" }}
          >
            <AnimatedPanel
              alt="dandelion blowing"
              src={assets + "dandelion.mp4"}
            />
            <AnimatedPanel
              alt="a nourishing school"
              src={assets + "school.mp4"}
            />
          </div>

          <div className="comic-row" style={{ gridTemplateColumns: "1fr" }}>
            <AnimatedPanel alt="train" src={assets + "train.mp4"} />
          </div>

          <div className="comic-row" style={{ gridTemplateColumns: "1fr" }}>
            <AnimatedPanel
              alt="community gathering"
              src={assets + "gathering.mp4"}
            />
          </div>
        </>
      ) : (
          //book mode: panels arranged in the form of a book, constant motion.
        <BookView spread={spread} setSpread={setSpread} />
      )}
    </section>
  );
}
