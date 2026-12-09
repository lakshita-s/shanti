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
      </div>
    </section>
  );
}
