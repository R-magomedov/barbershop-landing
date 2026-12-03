import { DIKIDI_BOOKING_URL } from '../dikidiBooking';

const Hero = () => {
  return (
    <section id="booking" className="hero">
      <div className="hero__container">
        <h1 className="hero__title">
          СТРИЖКА ДЛЯ<br />
          <span className="hero__title-accent">МУЖЧИН</span>
        </h1>
        <p className="hero__subtitle">
          Классические мужские стрижки, моделирование бороды
        </p>
        <a href={DIKIDI_BOOKING_URL} className="btn btn--primary hero__booking">
          Выбрать услугу и время <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
