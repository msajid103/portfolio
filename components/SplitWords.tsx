/**
 * Headline that rises in word by word. CSS only (no JS).
 * `accentFrom` is the index of the first word that gets the accent gradient.
 */
export default function SplitWords({
  text, accentFrom, startDelay = 0.1, step = 0.07,
}: { text: string; accentFrom?: number; startDelay?: number; step?: number }) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="sw-w">
            <span
              className={`sw-i ${accentFrom !== undefined && i >= accentFrom ? "grad-text italic" : ""}`}
              style={{ "--d": `${startDelay + i * step}s` } as React.CSSProperties}
            >
              {w}
            </span>
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </>
  );
}
