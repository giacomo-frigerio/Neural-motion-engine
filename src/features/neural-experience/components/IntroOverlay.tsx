interface IntroOverlayProps {
  started: boolean;
}

export default function IntroOverlay({ started }: IntroOverlayProps) {
  return (
    <>
      <section className="hero-overlay" aria-label="Presentazione">
        <p className="hero-kicker">Neural Motion Engine</p>
        {/* <h1>
          Touch the
          <span> network.</span>
        </h1> */}
        <p className="hero-description">
          Muovi il cursore per alterare il campo neurale. Clicca per generare
          un'onda d'urto. Tieni premuto per invertire la gravità.
        </p>

        <div className="hero-status">
          <span className="status-dot" />
          Sistema neurale attivo
        </div>
      </section>

      <aside className={`interaction-hint ${started ? "is-hidden" : ""}`}>
        <span className="mouse-symbol" aria-hidden="true" />
        Muovi il mouse nella rete
      </aside>

      <div className="corner-frame corner-frame--top" />
      <div className="corner-frame corner-frame--bottom" />
    </>
  );
}
