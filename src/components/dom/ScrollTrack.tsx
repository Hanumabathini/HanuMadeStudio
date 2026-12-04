import { BEATS, SCROLL_VH } from "@/lib/beats";

/**
 * The film's length. Five empty anchors sized by their share of the master
 * clock — nothing visible lives here, but beats stay linkable (#reveal…).
 */
export function ScrollTrack() {
  return (
    <div aria-hidden>
      {BEATS.map((b) => (
        <div key={b.id} id={b.id} style={{ height: `${(b.end - b.start) * SCROLL_VH}vh` }} />
      ))}
    </div>
  );
}
