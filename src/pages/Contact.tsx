export default function Contact() {
  return (
    <div className="page">
      <h1>Контакти</h1>
      <p className="lead">Свържете се с нас.</p>
      <section className="content-block contact-info">
        <p>
          <strong>Имейл:</strong>{' '}
          <a href="mailto:info@example.com">info@example.com</a>
        </p>
        <p>
          <strong>Телефон:</strong> +359 2 XXX XXXX
        </p>
        <p>
          <strong>Адрес:</strong> гр. София, ул. Примерна 1
        </p>
      </section>
    </div>
  );
}
