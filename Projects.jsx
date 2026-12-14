import { useMemo, useState } from "react";
import { projects } from "../data";
import Reveal from "./Reveal";

// Lista de projetos com filtro por categoria.
export default function Projects() {
  const [filter, setFilter] = useState("Todos");

  // useMemo: só recalcula as categorias se a lista de projetos mudar.
  const categories = useMemo(
    () => ["Todos", ...new Set(projects.map((p) => p.category))],
    []
  );

  const visible = projects.filter(
    (p) => filter === "Todos" || p.category === filter
  );

  return (
    <section id="projetos" className="section container">
      <Reveal>
        <h2>Projetos</h2>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              className={`chip ${filter === c ? "chip--active" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="project-list">
        {visible.map((p) => (
          <Reveal as="li" key={p.id} className="project">
            <a href={p.url}>
              <span className="project__year">{p.year}</span>
              <span className="project__body">
                <strong>{p.title}</strong>
                <small>{p.description}</small>
              </span>
              <span className="project__cat">{p.category}</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
