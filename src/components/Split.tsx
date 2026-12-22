/**
 * Sets a line of text as words that rise out of a mask one after another. Put it
 * inside an element with `data-reveal="split"`. The text stays plain, selectable
 * and readable in the source; the motion is all in globals.css.
 */
export function Split({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={i}>
      {i > 0 && " "}
      <span className="mask"><span style={{ "--i": from + i } as React.CSSProperties}>{word}</span></span>
    </span>
  ));
}
