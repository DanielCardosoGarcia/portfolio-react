import useTheme from "./hooks/useTheme";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import { profile } from "./data";

// Componente raiz: monta a página na ordem das seções.
export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="footer container">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </>
  );
}
