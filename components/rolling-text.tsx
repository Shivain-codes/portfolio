export function RollingText({ text }: { text: string }) {
  return (
    <span className="rolling-text" aria-label={text}>
      {Array.from(text).map((char, i) => (
        <span
          key={i}
          className="rolling-char"
          aria-hidden="true"
          style={{ transitionDelay: `${i * 0.012}s` }}
        >
          <span className="rolling-primary">
            {char === " " ? "\u00a0" : char}
          </span>
          <span className="rolling-copy">{char === " " ? "\u00a0" : char}</span>
        </span>
      ))}
    </span>
  );
}
