import DriftRow from "@/components/website/DriftRow";
import { photoFocus } from "@/components/website/content";

/* The base site's signature band: a full-bleed row of photos at one height,
   uneven widths and 1px gaps, drifting sideways on its own. Hold a finger on
   one and that row stops until you let go; the other rows keep going. */

// Mixed shapes give the strip its uneven, justified rhythm — but all of them
// upright now, since the photographs are portrait and a wide cell would crop
// the heads off them.
const STRIP_ASPECTS = ["3/4", "4/5", "2/3", "4/5", "3/4"];

export default function FilmStrip({ images, reverse = false }: { images: string[]; reverse?: boolean }) {
  /* Half the track has to be wider than the screen for the loop to be seamless.
     A short set is repeated more often than a long one to get there, and the
     whole run is then doubled — that second copy is what the loop wraps onto. */
  const copies = Math.max(2, Math.ceil(14 / Math.max(images.length, 1)));
  const run = Array.from({ length: copies }, () => images).flat();
  const track = [...run, ...run];

  return (
    <DriftRow reverse={reverse} innerClassName="gap-px">
      {track.map((image, i) => (
        <div
          key={i}
          style={{ aspectRatio: STRIP_ASPECTS[i % STRIP_ASPECTS.length] }}
          /* Phones keep the height they were given; a laptop and a desktop have the
             room for a bigger frame, so the strip grows from tablet width up. */
          className="h-44 shrink-0 overflow-hidden bg-white/5 sm:h-56 lg:h-72 xl:h-80"
        >
          <img
            src={image}
            alt=""
            loading="lazy"
            draggable={false}
            style={{ objectPosition: photoFocus(image) }}
            className="h-full w-full object-cover opacity-85 transition-opacity duration-500 hover:opacity-100"
          />
        </div>
      ))}
    </DriftRow>
  );
}
