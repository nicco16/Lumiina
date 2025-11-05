import React, { useEffect, useState } from "react";
import "./Comentarios.css";

/*
  Comentarios:
  - Permite enviar comentarios (nombre + mensaje).
  - Guarda y carga desde localStorage para persistencia.
  - Permite eliminar comentarios individualmente.
*/
export default function Comentarios() {
  const [comentarios, setComentarios] = useState(() => {
    const raw = localStorage.getItem("comentarios");
    return raw ? JSON.parse(raw) : [];
  });
  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    localStorage.setItem("comentarios", JSON.stringify(comentarios));
  }, [comentarios]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nombre.trim() || !mensaje.trim()) return;
    const nuevo = { id: Date.now(), nombre: nombre.trim(), mensaje: mensaje.trim() };
    setComentarios([nuevo, ...comentarios]);
    setNombre(""); setMensaje("");
  };

  const eliminar = (id) => setComentarios(comentarios.filter(c => c.id !== id));

  return (
    <section className="comentarios-section container fade-in" id="comentarios">
      <h2 className="section-title">Deja tu comentario</h2>

      <form className="comentarios-form" onSubmit={handleSubmit}>
        <input value={nombre} onChange={(e)=>setNombre(e.target.value)} placeholder="Tu nombre" />
        <textarea value={mensaje} onChange={(e)=>setMensaje(e.target.value)} placeholder="Escribe tu comentario..." />
        <div style={{display:'flex',gap:'.6rem',justifyContent:'center'}}>
          <button className="btn" type="submit" style={{background:'var(--accent)',color:'#fff'}}>Enviar</button>
        </div>
      </form>

      <div className="comentarios-list">
        {comentarios.length === 0 && <p style={{color:'var(--muted)'}}></p>}
        {comentarios.map(c => (
          <div className="comentario-card" key={c.id}>
            <h4>{c.nombre}</h4>
            <p>{c.mensaje}</p>
            <button className="btn-eliminar" onClick={() => eliminar(c.id)}>Eliminar</button>
          </div>
        ))}
      </div>
    </section>
  );
}
