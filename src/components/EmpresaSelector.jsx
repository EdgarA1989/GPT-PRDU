import React from "react";
import { useFormContext } from "react-hook-form";

const EmpresaSelector = ({ idcSelected, data }) => {
  const { register, setValue } = useFormContext();

  const empresasDisponibles = idcSelected
    ? data.find((item) => item.idc === idcSelected.idc)?.empresa || []
    : [];

  const mostrarInput =
    idcSelected?.idc === "901" ||
    idcSelected?.idc === "915" ||
    idcSelected?.idc === "917";

  return (
    <div className="empresa_consulta_contenedor">
      <label htmlFor="id_empresa">ID Empresas</label>

      {mostrarInput ? (
        <input
          {...register("empresa")}
          id="id_empresa_input"
          type="text"
          placeholder="IDE"
        />
      ) : (
        <select
          {...register("empresa")}
          id="id_empresa"
          onChange={(e) => setValue("empresa", e.target.value)}
        >
          <option value="empresa_todos">Todos</option>
          {empresasDisponibles.map((empresa) => (
            <option key={empresa.ide} value={empresa.ide}>
              {empresa.ide}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

export default EmpresaSelector;
