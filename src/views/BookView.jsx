import AnimatedPanel from "../components/AnimatedPanel.jsx";

const assets = `${import.meta.env.BASE_URL}panels/`;

export default function BookView({ spread, setSpread }) {
  // spread index: where each spread represents two pages.
  const firstSpread = 0;
  const lastSpread = 3;

  const goToPreviousSpread = () => {
    setSpread((currentSpread) => Math.max(firstSpread, currentSpread - 1));
  };

  const goToNextSpread = () => {
    setSpread((currentSpread) => Math.min(lastSpread, currentSpread + 1));
  };

  return (
    <div className="book-view">
      {/* remounting by key keeps each spread's media state isolated. */}
      <div className="book" key={spread}>
        {spread === 0 && (
          <>
            {/* pages 1-2 */}
            <article className="book-page">
              <div
                className="comic-row"
                style={{ gridTemplateColumns: "0.600fr 1.432fr" }}
              >
                <AnimatedPanel alt="sun" src={assets + "sun.mp4"} autoplay />
                <AnimatedPanel
                  alt="bird opens window, a girl wakes up"
                  src={assets + "waking.mp4"}
                  autoplay
                />
              </div>
              <p className="book-poem">
                The day begins with nature's clock; sunlight shining, slow
                awakening.
              </p>
              <span className="page-number">1</span>
            </article>

            <article className="book-page">
              <div
                className="comic-row"
                style={{ gridTemplateColumns: "1.432fr 0.959fr" }}
              >
                <img alt="a house" src={assets + "home.png"} />
                <AnimatedPanel
                  alt="tiger"
                  src={assets + "tiger.mp4"}
                  autoplay
                />
              </div>
              <p className="book-poem">
                Pockets of warmth to live in, a community of all
                organisms—flora, fauna, and folk.
              </p>
              <span className="page-number">2</span>
            </article>
          </>
        )}

        {spread === 1 && (
          <>
            {/* pages 3-4 */}
            <article className="book-page">
              <div className="comic-row">
                <AnimatedPanel
                  alt="distributing chai to community"
                  src={assets + "chai.mp4"}
                  autoplay
                />
              </div>

              <p className="book-poem">
                We take turns in the work of caring for one another, thriving in
                harmony.
              </p>
              <span className="page-number">3</span>
            </article>
            <article className="book-page">
              <div
                className="comic-row"
                style={{ gridTemplateColumns: "1.595fr 1.434fr" }}
              >
                <AnimatedPanel
                  alt="harvesting carrots"
                  src={assets + "carrots.mp4"}
                  autoplay
                />
                <AnimatedPanel
                  alt="bird's eye view of harvest"
                  src={assets + "harvest.mp4"}
                  autoplay
                />
              </div>

              <div
                className="comic-row"
                style={{ gridTemplateColumns: "1.432fr 0.600fr" }}
              >
                <AnimatedPanel
                  alt="cattle grazing freely"
                  src={assets + "cattle.mp4"}
                  autoplay
                />
                <img alt="Beans" src={assets + "beans.png"} />
              </div>
              <p className="book-poem">
                What the Earth gives, returned in care. Everyone contributes and
                everyone benefits.
              </p>
              <span className="page-number">4</span>
            </article>
          </>
        )}

        {spread === 2 && (
          <>
            {/* pages 5-6 */}
            <article className="book-page">
              <div
                className="comic-row"
                style={{ gridTemplateColumns: "0.600fr 1.432fr" }}
              >
                <AnimatedPanel
                  alt="dandelion blowing"
                  src={assets + "dandelion.mp4"}
                  autoplay
                />
                <img alt="a nourishing school" src={assets + "school.png"} />
              </div>

              <p className="book-poem">
                We learn from one another, and from all that lives. From
                childhood to adulthood, nourish and nourished.
              </p>
              <span className="page-number">5</span>
            </article>
            <article className="book-page">
              <div className="comic-row" style={{ gridTemplateColumns: "1fr" }}>
                <img
                  alt="train"
                  src={assets + "train.png"}
                  style={{ aspectRatio: "12 / 2" }}
                />
              </div>
              <div className="comic-row" style={{ gridTemplateColumns: "1fr" }}>
                <AnimatedPanel
                  alt="fish swimming"
                  src={assets + "fishies-wide.mp4"}
                  autoplay
                />
              </div>
              <p className="book-poem">
                There is no hurry, no finish line to race towards. There is only
                the soft, beating thrum of life.
              </p>
              <span className="page-number">6</span>
            </article>
          </>
        )}

        {spread === 3 && (
          // full-spread panel to end the book.
          <div className="full-spread">
            <AnimatedPanel
              alt="community gathering"
              src={assets + "gathering.mp4"}
              autoplay
            />

            <div className="spread-bottom">
              <div className="spread-half">
                <p className="book-poem">On an equal plane, we thrive. Care is the default, intention</p>
                <span className="page-number">7</span>
              </div>

              <div className="spread-half">
                <p className="book-poem">guiding; a peaceful life imbued with prosperity as a result.</p>
                <span className="page-number">8</span>
              </div>
            </div>
          </div>
        )}
      </div>
      <nav className="book-navigation" aria-label="Book pages">
        <button disabled={spread === firstSpread} onClick={goToPreviousSpread}>
          ← Previous
        </button>
        <button disabled={spread === lastSpread} onClick={goToNextSpread}>
          Next →
        </button>
      </nav>
    </div>
  );
}
