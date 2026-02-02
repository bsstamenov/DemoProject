export default function About() {
  return (
    <div className="page">
      <h1>За нас</h1>
      <p className="lead">Информация за нас и нашата дейност.</p>
      <section className="content-block">
        <p>
          Този демо проект е изграден с React, Vite и TypeScript. Целта е да
          покаже responsive дизайн и удобна навигация на различни екрани.
        </p>
        <p>
          На мобилни устройства менюто се отваря с бутон, а на по-големи екрани
          линковете са винаги видими в хедъра.
        </p>
      </section>
    </div>
  );
}
