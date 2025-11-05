import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductSeccion from "./components/ProductSeccion";
import Comentarios from "./components/Comentarios";
import Footer from "./components/Footer";
import Esencias from "./components/Esencias";

/*
  App principal:
  - Gestiona el tema (light/dark) persistente en localStorage.
  - Provee función onNavigate para scroll suave con offset por header sticky.
*/
export default function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? saved : "light";
  });

  useEffect(() => {
    // Aplicar el tema a <html> para usar variables CSS
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // scrollToId: scroll suave a un id, teniendo en cuenta header sticky
  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const headerHeight = document.querySelector(".header")?.offsetHeight || 0;
    const y = el.getBoundingClientRect().top + window.pageYOffset - headerHeight;
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div className="app-root">
      <Header theme={theme} setTheme={setTheme} onNavigate={scrollToId} />

      <main>
        <section id="hero">
          <Hero />
        </section>

        <section id="productos">
          <ProductSeccion />
        </section>

        <section id="esencias">
        <Esencias />
        </section>

        <section id="comentarios">
          <Comentarios />
        </section>
      </main>

      <Footer />
    </div>
  );
}
