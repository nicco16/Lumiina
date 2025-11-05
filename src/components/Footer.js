import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer id="footer" className="footer">
      <div className="footer-container">
        {/* Sección contacto */}
        <div className="footer-section">
          <h4>Contacto</h4>
          <p>📞 +598 94 123 456</p>
          <p>📧 contacto@lumiina.com</p>
          <p>📍 Nueva Helvecia, Colonia, Uruguay</p>
        </div>
               {/* Sección contacto */}
        <div className="footer-section">
          <h4>Redes Sociales</h4>
          <p>Instagram</p>
        </div>

        {/* Sección horarios */}
        <div className="footer-section">
          <h4>Horarios</h4>
          <p>Lunes a Viernes: 10:00 - 19:00</p>
          <p>Sábados: 10:00 - 14:00</p>
          <p>Domingos: Cerrado</p>
        </div>

        {/* Mapa */}
        <div className="footer-section footer-map">
          <h4>Ubicación</h4>
          <iframe
            title="Mapa Lumiína"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26368.952427556007!2d-57.25794110208998!3d-34.29651006900007!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95a3c0fb8c69a0a7%3A0x219ef5d0854c1ddf!2s70300%20Nueva%20Helvecia%2C%20Departamento%20de%20Colonia!5e0!3m2!1ses!2suy!4v1762180466159!5m2!1ses!2suy"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>

      {/* Pie de página */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Lumiína. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
