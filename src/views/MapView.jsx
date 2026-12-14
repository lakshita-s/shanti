export default function MapView({ onEnter }) {
  const mapGifSrc = `${import.meta.env.BASE_URL}map.gif`;

  return (
    <section className="map-view" aria-label="explore shanti">
      <div
        className="map-image-wrap"
        role="img"
        aria-label="illustrated map of shanti"
        style={{ backgroundImage: `url(${mapGifSrc})` }}
      >
        {/* hotspot to navigate to comic */}
        <button
          className="map-hotspot"
          aria-label="enter story"
          onClick={onEnter}
        />
        <p className="map-intro">
          Welcome to Shanti, a speculative world imagined for humanitarian
          design. Click on the home to begin your exploration.
        </p>
        {/* Here, everyday life is built around care: for the land, for
          one another, and for the systems that sustain a community. */}
      </div>
    </section>
  );
}
