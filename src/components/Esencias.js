import React from "react";
import "./Esencias.css";

// Datos de ejemplo: podrías reemplazarlos por tus productos reales
const esencias = [
  {
    id: 1,
    nombre: "Luz de Luna",
    aroma: "Lavanda & Vainilla",
    imagen: "/img/vela1.jpg",
  },
  {
    id: 2,
    nombre: "Amanecer Dorado",
    aroma: "Cítricos & Miel",
    imagen: "/img/vela2.jpg",
  },
  {
    id: 3,
    nombre: "Bosque Encantado",
    aroma: "Pino & Sándalo",
    imagen: "/img/vela3.jpg",
  },
  {
    id: 4,
    nombre: "Noche Serena",
    aroma: "Jazmín & Ámbar",
    imagen: "/img/vela4.jpg",
  },
    {
    id: 4,
    nombre: "Noche Serena",
    aroma: "Jazmín & Ámbar",
    imagen: "/img/vela4.jpg",
  },
];

const Esencias = () => {
  return (
    <section id="esencias" className="esencias-section">
      <h2 className="esencias-title">Nuestras Esencias</h2>

      {/* Contenedor del slider horizontal */}
      <div className="esencias-slider">
        {esencias.map((item) => (
          <div key={item.id} className="esencia-card">
            <img src={item.imagen} alt={item.nombre} className="esencia-img" />

            {/* Capa visible al hacer hover */}
            <div className="esencia-overlay">
              <h3>{item.nombre}</h3>
              <p>{item.aroma}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Esencias;
