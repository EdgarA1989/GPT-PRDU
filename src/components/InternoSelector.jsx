import React from "react";
import { useFormContext } from "react-hook-form";
import "../styles/internoSelector.css";

const InternoSelector = ({ displayStyle }) => {
  const { setValue, watch, register } = useFormContext();

  const internos = watch("internos") || "Todos"; // Valor seleccionado en el select
  const internosInputs = watch("internosInputs") || [""]; // Lista de internos

  const modo = watch("internos");

  const handleAddInput = () => {
    if (internosInputs.length < 4) {
      setValue("internosInputs", [...internosInputs, ""]);
    }
  };

  const handleRemoveInput = () => {
    if (internosInputs.length > 1) {
      setValue("internosInputs", internosInputs.slice(0, -1));
    }
  };

  const handleInputChange = (index, value) => {
    const updatedInputs = [...internosInputs];
    updatedInputs[index] = value;
    setValue("internosInputs", updatedInputs);
  };

  return (
    <>
      <div className="interno_updated" style={{ display: displayStyle }}>
        <label htmlFor="idTerminal">Interno</label>
        <select
          {...register("internos")}
          id="opcionInterno"
          onChange={(e) => setValue("internos", e.target.value)}
          value={internos}
        >
          <option value="Todos">Todos</option>
          <option value="PorInterno">Por Interno/s</option>
        </select>
      </div>

      <div className="form_internos" style={{ display: displayStyle }}>
        <div
          className="mas_internos"
          style={{ display: internos === "PorInterno" ? "block" : "none" }}
        >
          {internosInputs.map((inputValue, index) => (
            <input
              key={index}
              type="text"
              className="idTerminal"
              value={inputValue}
              required={modo === "PorInterno"}
              disabled={modo !== "PorInterno"}
              style={{ marginRight: "0px" }}
              {...register(`internosInputs.${index}`)}
              onChange={(e) => handleInputChange(index, e.target.value)}
            />
          ))}
        </div>

        <div
          className="span_internos"
          style={{ display: internos === "PorInterno" ? "flex" : "none" }}
        >
          <span className="agregar_interno" onClick={handleAddInput}>
            ➕
          </span>
          <span className="quitar_interno" onClick={handleRemoveInput}>
            ➖
          </span>
        </div>
      </div>
    </>
  );
};

export default InternoSelector;
