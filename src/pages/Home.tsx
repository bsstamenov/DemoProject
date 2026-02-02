export default function Home() {
  return (
    <div className="page">
      <h1>Начало</h1>
      <p className="lead">Добре дошли на началната страница.</p>
      <section className="card-grid">
        <article className="card">
          <h2>Бързо</h2>
          <p>Сайтът се зарежда бързо и работи плавно на всички устройства.</p>
        </article>
        <article className="card">
          <h2>Responsive</h2>
          <p>Адаптира се към мобилни телефони, таблети и десктоп.</p>
        </article>
        <article className="card">
          <h2>Модерен дизайн</h2>
          <p>Чист и приятен изглед с поддръжка на светла и тъмна тема.</p>
        </article>
      </section>
    </div>
  );
}
