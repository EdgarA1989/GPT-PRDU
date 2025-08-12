import React, { useState, useEffect } from "react";
import { useFormContext } from "react-hook-form";
import "../styles/versionSelector.css";

const VersionSelector = ({ displayStyle }) => {
  const { setValue, watch, register, getValues } = useFormContext();
  const [condicion, setCondicion] = useState("igual");
  const [versionInputs, setVersionInputs] = useState([""]);

  const modo = watch("versiones");

  const handleCondicionChange = (e) => {
    setCondicion(e.target.value);
  };

  const handleAddInput = () => {
    if (versionInputs.length < 4) {
      setVersionInputs([...versionInputs, ""]);
    }
  };

  const handleRemoveInput = () => {
    if (versionInputs.length > 1) {
      setVersionInputs(versionInputs.slice(0, -1));
    }
  };

  const handleInputChange = (index, value) => {
    const updatedInputs = [...versionInputs];
    updatedInputs[index] = value;
    setVersionInputs(updatedInputs);
    setValue(`version_${index}`, value); // Guarda cada versión en un campo diferente
  };

  // Registrar dinámicamente los inputs con `useEffect`
  useEffect(() => {
    versionInputs.forEach((_, index) => {
      const inputName = `version_${index}`;
      if (!getValues(inputName)) {
        register(inputName, { required: true });
      }
    });
  }, [versionInputs, register, getValues]);

  return (
    <>
      <div className="version_updated" style={{ display: displayStyle }}>
        <label htmlFor="version">Versión</label>
        <select {...register("version")} id="opcionVersion">
          <option value="Todos">Todos</option>
          <option value="PorVersion">Por Versión</option>
        </select>
      </div>
      <div className="form_version" style={{ display: displayStyle }}>
        <div
          className="mas_version"
          style={{
            display: watch("version") === "PorVersion" ? "flex" : "none",
          }}
        >
          {versionInputs.map((inputValue, index) => (
            <input
              className="input_version"
              key={index}
              type="text"
              required={modo === "PorVersion"}
              disabled={modo !== "PorVersion"}
              id={`version-${index}`}
              {...register(`version_${index}`, { required: true })}
              value={inputValue}
              onChange={(e) => handleInputChange(index, e.target.value)}
            />
          ))}
          <span className="span_mas" onClick={handleAddInput}>
            ➕
          </span>
          <span className="span_menos" onClick={handleRemoveInput}>
            ➖
          </span>
        </div>
        <div
          className="condicion"
          style={{
            display: watch("version") === "PorVersion" ? "flex" : "none",
          }}
        >
          <label htmlFor="igual">Igual</label>
          <input
            type="radio"
            value="igual"
            name="condicion"
            checked={condicion === "igual"}
            onChange={handleCondicionChange}
          />

          <label htmlFor="distinto">Distinto</label>
          <input
            type="radio"
            value="distinto"
            name="condicion"
            checked={condicion === "distinto"}
            onChange={handleCondicionChange}
          />
        </div>
      </div>
    </>
  );
};

export default VersionSelector;
