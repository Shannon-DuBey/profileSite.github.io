import { profile, hero } from '../../data/site.js';
import Button from '../atoms/Button.jsx';

export default function Hero() {
  const [first, ...rest] = profile.name.split(' ');
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <div className="hero__title">
            <h1>{first} <span className="accent">{rest.join(' ')}</span></h1>
            <p className="hero__role">{profile.role}</p>
          </div>
          <div className="hero__row">
            <p className="hero__tagline">{hero.tagline.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : p))}</p>
            <Button href="#skills">{hero.button} <span aria-hidden="true">↓</span></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
