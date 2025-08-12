import React from "react";
import { useMensaje } from "../contexts/MensajeContext"; // Importar el hook
import "../styles/formBD.css";

const FormBD = () => {
  const { selectValue, setSelectValue } = useMensaje(); // Acceder al estado y setter del contexto

  const seleccionarBase = (base) => {
    switch (base) {
      case "VersionActiva":
        return "Verifica las versiones de EOD,LIN,HOT y FW disponibles en el concentrador";
      case "Updated":
        return "Verifica las ultimas descargas de EOD,LIN,HOT y FW disponibles en el concentrador";
      case "versionesRegistradas":
        return "Verifica las versiones que registro el ENE en su última conexión con el concentrador";
      default:
        return "";
    }
  };

  const handleSelectChange = (e) => {
    const baseElegida = e.target.value;
    setSelectValue(baseElegida); // Actualiza el valor del select en el contexto
  };

  return (
    <div className="empresa_contenedor">
      <h1>Elegir Consulta:</h1>
      <div className="empresa_busqueda">
        <form className="formulario_general">
          <label htmlFor="id_empresa">Consultar Por</label>
          <select
            name="idBase"
            id="id_base"
            value={selectValue} // El valor seleccionado se extrae del contexto
            onChange={handleSelectChange}
          >
            <option value="" disabled>
              Selecciona una opción
            </option>
            <option value="VersionActiva">Versiones Disponibles</option>
            <option value="Updated">Versiones Descargadas</option>
            <option value="versionesRegistradas">Versiones Registradas</option>
          </select>

          <span
            className="span_base"
            style={{ display: selectValue ? "block" : "none" }} // Se muestra el span solo si hay valor seleccionado
          >
            {seleccionarBase(selectValue)}
          </span>
        </form>
      </div>
    </div>
  );
};

export default FormBD;
