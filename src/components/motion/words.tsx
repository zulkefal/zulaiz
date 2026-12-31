/*
  A headline whose words rise out of a mask one after another, in CSS, so it
  plays on first paint. Each word sits in its own clipping box; the small
  bottom padding keeps descenders (g, y, p) from being cut off. Screen readers
  get the plain sentence, since the words are still ordinary text in order.
*/
export function Words({
  text,
  delay = 0,
  step = 0.06,
}: {
  text: string;
  /* Seconds before the first word starts. */
  delay?: number;
  /* Seconds between words. */
  step?: number;
}) {
  const words = text.split(" ");
  return (
    <>
      {words.map((word, i) => (
        <span key={i}>
          <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
            <span
              className="animate-word inline-block"
              style={{ animationDelay: `${(delay + i * step).toFixed(2)}s` }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}
