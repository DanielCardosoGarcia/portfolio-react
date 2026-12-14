import useInView from "../hooks/useInView";

// Envolve qualquer conteúdo e aplica o fade-in quando ele aparece na tela.
export default function Reveal({ children, as: Tag = "div", className = "" }) {
  const [ref, visible] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`}>
      {children}
    </Tag>
  );
}
