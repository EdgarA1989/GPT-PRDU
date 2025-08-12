import React from "react";
import { useFormContext } from "react-hook-form";

const CheckupdateSelector = ({ updates }) => {
  const { setValue, watch, register } = useFormContext();

  const tipoUpdates = watch("tipoUpdates") || [];
  const todosSeleccionados = tipoUpdates.includes("Todos");

  const handleChange = (e) => {
    const { value, checked } = e.target;
    if (value === "Todos") {
      setValue("tipoUpdates", checked ? ["Todos"] : []);
    } else {
      setValue(
        "tipoUpdates",
        checked
          ? [...tipoUpdates.filter((item) => item !== "Todos"), value]
          : tipoUpdates.filter((item) => item !== value)
      );
    }
  };

  return (
    <>
      <div className="checkbox_contenedor_titulo">
        <h3>Archivo</h3>
      </div>

      <div className="checkbox_contenedor_opciones">
        {updates.map((update, index) => (
          <label key={index}>
            <input
              className="dispositivo_tipoupdate"
              type="checkbox"
              name="update"
              value={update}
              {...register("updates")}
              onChange={handleChange}
              disabled={todosSeleccionados && update !== "Todos"}
              checked={
                update === "Todos"
                  ? todosSeleccionados
                  : tipoUpdates.includes(update)
              }
            />
            {update}
          </label>
        ))}
      </div>
    </>
  );
};

export default CheckupdateSelector;
