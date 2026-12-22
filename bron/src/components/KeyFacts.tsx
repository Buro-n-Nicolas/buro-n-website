// Strook met kerngetallen: in één oogopslag te lezen.
export function KeyFacts({items}: {items: {k: string; v: string}[]}) {
  return (
    <section className="keyfacts" aria-label="In het kort">
      <section className="container">
        <ul className="keyfacts__list">
          {items.map((f) => (
            <li key={f.k}>
              <strong>{f.k}</strong>
              <span>{f.v}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
}
