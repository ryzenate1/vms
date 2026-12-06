/** Splits a headline into words that rise out of a mask on load. Pure CSS animation; text remains normal DOM text. */
export function Words({ text, start = 0 }: { text: string; start?: number }) {
  const words = text.split(" ");
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="w"><span style={{ ["--i" as string]: i + start }}>{w}</span></span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </>
  );
}
