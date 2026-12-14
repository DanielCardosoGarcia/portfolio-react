import { profile } from "../data";

// Primeira seção: apresentação curta e botão para os projetos.
export default function Hero() {
  return (
    <section id="top" className="hero container">
      <p className="eyebrow">{profile.role}</p>
      <h1>{profile.intro}</h1>
      <a className="btn" href="#projetos">Ver projetos →</a>
    </section>
  );
}
