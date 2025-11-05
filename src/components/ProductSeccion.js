import React, { useEffect, useRef, useState } from "react";
import "./ProductSeccion.css";

/*
  ProductSeccion:
  - Muestra productos en un slider horizontal tipo catálogo.
  - Permite filtrar por categoría.
  - Al hacer click en una card abre un modal con más información.
  - Tiene autoplay horizontal que pausa al hover.
*/
export default function ProductSeccion() {
  const productos = [
    { id: 1, nombre: "Vela Lavanda", precio: "$450", categoria: "Aromáticas", descripcion: "Relajante aroma floral de lavanda.", imagen: "/images/vela1.jpg" },
    { id: 2, nombre: "Vela Decorativa Blanca", precio: "$380", categoria: "Decorativas", descripcion: "Minimalista y elegante.", imagen: "/images/vela2.jpg" },
    { id: 3, nombre: "Vela Souvenir Floral", precio: "$300", categoria: "Souvenirs", descripcion: "Ideal para eventos.", imagen: "/images/vela3.jpg" },
    { id: 4, nombre: "Vela Cítricos del Alba", precio: "$470", categoria: "Aromáticas", descripcion: "Notas cítricas frescas.", imagen: "/images/vela4.jpg" },
    { id: 5, nombre: "Vela de Coco Minimal", precio: "$490", categoria: "Decorativas", descripcion: "Cera natural, aroma a coco.", imagen: "/images/vela5.jpg" },
  ];

  const [categoria, setCategoria] = useState("Todas");
  const sliderRef = useRef(null);
  const autoScrollRef = useRef(null);

  const filtrados = categoria === "Todas" ? productos : productos.filter(p => p.categoria === categoria);

  // Autoplay horizontal: desplaza el contenedor a la derecha constantemente
  useEffect(() => {
    const container = sliderRef.current;
    if (!container) return;
    let paused = false;

    const step = () => {
      if (paused) return;
      container.scrollLeft += 1;
      if (container.scrollLeft >= container.scrollWidth - container.clientWidth) {
        container.scrollLeft = 0;
      }
    };

    autoScrollRef.current = setInterval(step, 20);

    const onEnter = () => { paused = true; };
    const onLeave = () => { paused = false; };

    container.addEventListener("mouseenter", onEnter);
    container.addEventListener("mouseleave", onLeave);

    return () => {
      clearInterval(autoScrollRef.current);
      container.removeEventListener("mouseenter", onEnter);
      container.removeEventListener("mouseleave", onLeave);
    };
  }, [categoria]);

  return (
    <section className="productos-section container fade-in">
      <h2 className="section-title">Nuestras Velas</h2>

      <div className="filtros" role="tablist" aria-label="Filtros de categoría">
        {["Todas", "Aromáticas", "Decorativas", "Souvenirs"].map(cat => (
          <button key={cat} className={cat === categoria ? "activo" : ""} onClick={() => setCategoria(cat)}>{cat}</button>
        ))}
      </div>

      <div className="productos-container" ref={sliderRef}>
        {filtrados.map(producto => (
          <article key={producto.id} className="product-card" >
            <img src={producto.imagen} alt={producto.nombre} />
            <div className="card-content">
              <h3>{producto.nombre}</h3>
              <p className="precio">{producto.precio}</p>
           
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

