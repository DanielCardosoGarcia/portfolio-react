import { useEffect, useRef, useState } from "react";

// Devolve [ref, visivel]. Quando o elemento entra na tela, visivel vira true
// (uma vez só). Usado para a animação de "aparecer" ao rolar a página.
export default function useInView() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}
