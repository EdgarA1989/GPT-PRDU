import React from "react";
import "../styles/sideBar.css";
import { NavLink } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="sidebar_contenedor">
      <div className="logo_sube">
        <NavLink to="/">
          {" "}
          <img src="/IMG/logo_sube.png" alt="Logo Sube" />
        </NavLink>
      </div>
      <NavLink to="/lineas" className="sidebar_menu">
        Total Lineas
      </NavLink>
      <NavLink to="/base" className="sidebar_menu">
        Base de datos
      </NavLink>
      <NavLink to="/cargafw" className="sidebar_menu">
        Carga FW3000
      </NavLink>
      <NavLink to="/" className="sidebar_menu">
        Descargas
      </NavLink>
    </div>
  );
};

export default SideBar;
