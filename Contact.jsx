import { useState } from "react";
import { profile } from "../data";
import Reveal from "./Reveal";

// Formulário simples. Ao enviar, abre o app de e-mail do visitante (mailto:).
// Não precisa de servidor. Para envio real, troque handleSubmit por um fetch().
export default function Contact() {
  const [form, setForm] = useState({ name: "", message: "" });

  // Um único handler serve para todos os campos, usando o atributo "name".
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault(); // impede o recarregamento da página
    const subject = encodeURIComponent(`Contato de ${form.name}`);
    const body = encodeURIComponent(form.message);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="section container">
      <Reveal>
        <h2>Contato</h2>
        <form className="form" onSubmit={handleSubmit}>
          <input name="name" placeholder="Seu nome" value={form.name} onChange={handleChange} required />
          <textarea name="message" placeholder="Sua mensagem" rows="5" value={form.message} onChange={handleChange} required />
          <button className="btn" type="submit">Enviar</button>
        </form>
        <p className="socials">
          {profile.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </p>
      </Reveal>
    </section>
  );
}
