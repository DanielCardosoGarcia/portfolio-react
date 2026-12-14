import { profile } from "../data";
import Reveal from "./Reveal";

// Texto sobre você e lista de habilidades.
export default function About() {
  return (
    <section id="sobre" className="section container">
      <Reveal>
        <h2>Sobre</h2>
        {profile.about.map((text, i) => (
          <p key={i} className="lead">{text}</p>
        ))}
        <ul className="skills">
          {profile.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
