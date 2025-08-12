import React, { useContext } from "react";
import "../styles/formIDC.css";
import { ApiContext } from "../contexts/ApiContext";
import { useIdc } from "../contexts/IdcContext";

const FormIDC = () => {
  const { data, error, loading } = useContext(ApiContext);

  const { idcSelected, setIdcSelected } = useIdc();

  const handleChange = (e) => {
    const selected = data.find((item) => item.idc === e.target.value);
    setIdcSelected(selected || "");
  };

  return (
    <div className="empresa_contenedor">
      <h1>Elegir IDC:</h1>
      <div className="empresa_busqueda">
        <form className="formulario_general">
          <label htmlFor="id_concentrador"> ID Concentrador</label>
          <select
            name="id_concentrador"
            id="id_concentrador"
            required
            defaultValue=""
            onChange={handleChange}
          >
            {/* Muestra un mensaje si data está vacío */}
            {!data || data.length === 0 ? (
              <option value="" disabled>
                Selecciona una opción
              </option>
            ) : (
              <>
                <option value="" disabled>
                  Selecciona una opción
                </option>
                {data.map((item) => (
                  <option key={item.idc} value={item.idc}>
                    {item.idc}
                  </option>
                ))}
              </>
            )}
          </select>
          <label htmlFor="domicilio">Domicilio</label>
          <input
            type="text"
            disabled
            value={idcSelected?.direccion || "*****************"}
            id="domicilio"
            placeholder="Domicilio no disponible"
          />
        </form>
      </div>
    </div>
  );
};

export default FormIDC;
