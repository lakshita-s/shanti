export default function AnimatedPanel({ src, poster, alt, autoplay = false }) {
  // used in book mode where panels animate continuously.
  if (autoplay)
    return (
      <video
        src={src}
        poster={poster}
        aria-label={alt}
        autoPlay
        muted
        loop
        playsInline
      />
    );

  // interactive controls for scroll mode panels.
  function play(video) {
    video.play().catch(() => {});
  }

  function stop(video) {
    video.pause();
    video.load();
  }

  function toggle(video) {
    video.paused ? play(video) : stop(video);
  }

  return (
    <video
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="auto"
      tabIndex={0}
      aria-label={`${alt}: play or pause animation`}
      role="button"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") play(e.currentTarget);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") stop(e.currentTarget);
      }}
      onBlur={(e) => stop(e.currentTarget)}
      onClick={(e) => toggle(e.currentTarget)}
    />
  );
}
