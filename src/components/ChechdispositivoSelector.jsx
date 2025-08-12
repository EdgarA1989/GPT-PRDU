import React from "react";
import { useFormContext } from "react-hook-form";

const ChechdispositivoSelector = ({ soluciones }) => {
  const { setValue, watch, register } = useFormContext();

  const dispositivos = watch("dispositivos") || [];
  const todosSeleccionados = dispositivos.includes("Todos");

  const handleChange = (e) => {
    const { value, checked } = e.target;
    if (value === "Todos") {
      setValue("dispositivos", checked ? ["Todos"] : []);
    } else {
      setValue(
        "dispositivos",
        checked
          ? [...dispositivos.filter((item) => item !== "Todos"), value]
          : dispositivos.filter((item) => item !== value)
      );
    }
  };

  return (
    <>
      <div className="checkbox_contenedor_titulodispositivo">
        <h3>Dispositivo</h3>
      </div>
      <div className="checkbox_contenedor_dispositivo">
        {soluciones.map((solucion, index) => (
          <label key={index}>
            <input
              className="dispositivo_iddispositivo"
              type="checkbox"
              name="solucion"
              value={solucion}
              {...register("dispositivos")}
              onChange={handleChange}
              disabled={todosSeleccionados && solucion !== "Todos"}
              checked={
                solucion === "Todos"
                  ? todosSeleccionados
                  : dispositivos.includes(solucion)
              }
            />
            {solucion}
          </label>
        ))}
      </div>
    </>
  );
};

export default ChechdispositivoSelector;
