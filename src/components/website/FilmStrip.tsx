/* The base site's signature band: a full-bleed row of photos at one height,
   uneven widths and 1px gaps, drifting sideways on its own. */

// Mixed shapes give the strip the uneven, justified rhythm of the reference site.
const STRIP_ASPECTS = ["3/4", "3/2", "1/1", "4/5", "16/10"];

export default function FilmStrip({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  // One half of the track has to be wider than the viewport for the loop to be
  // seamless, so the photo set is repeated before the track is doubled.
  const half = [...images, ...images, ...images];
  const track = [...half, ...half];

  return (
    <div className="overflow-hidden">
      <div className={`flex w-max gap-px ${reverse ? "site-strip-reverse" : "site-strip"}`}>
        {track.map((image, i) => (
          <div
            key={i}
            style={{ aspectRatio: STRIP_ASPECTS[i % STRIP_ASPECTS.length] }}
            className="h-32 shrink-0 overflow-hidden bg-white/5 sm:h-44 lg:h-56"
          >
            <img
              src={image}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover opacity-85 transition-opacity duration-500 hover:opacity-100"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
