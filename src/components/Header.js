import React from "react";
import "./Header.css";

/*
  Header component:
  - Receives theme, setTheme and onNavigate props.
  - Renders logo, navigation links and theme toggle.
  - onNavigate(id) is called to scroll to sections with offset.
*/
export default function Header({ theme, setTheme, onNavigate }) {
 

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo" onClick={() => onNavigate("hero")}>Lúmiina</div>
      </div>
<nav className="nav-links" aria-label="Main navigation">
  <a href="#hero" onClick={() => onNavigate("hero")}>Inicio</a>
  <a href="#productos" onClick={() => onNavigate("productos")}>Productos</a>
  <a href="#esencias" onClick={() => onNavigate("esencias")}>Esencias</a>
  <a href="#comentarios" onClick={() => onNavigate("comentarios")}>Comentarios</a>
  <a href="#footer" onClick={() => onNavigate("footer")}>Contacto</a>
</nav>

  
    </header>
);
}
