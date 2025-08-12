import React, { useContext } from "react";
import { useForm, FormProvider } from "react-hook-form";
import "../styles/formConsulta.css";
import { useMensaje } from "../contexts/MensajeContext";
import VersionSelector from "./VersionSelector";
import InternoSelector from "./InternoSelector";
import EmpresaSelector from "./EmpresaSelector";
import ChechdispositivoSelector from "./ChechdispositivoSelector";
import CheckupdateSelector from "./CheckupdateSelector";
import { useIdc } from "../contexts/IdcContext";
import { ApiContext } from "../contexts/ApiContext";

const FormConsulta = () => {
  const soluciones = [
    "Laser 3080",
    "Laser 3075",
    "Laser 3090",
    "L3090-EMV(69)",
    "L3090-EMV(71)",
    "Tallion",
    "Sonda",
    "Sonda-EMV",
    "Todos",
  ];

  const updates = ["EOD", "LIN", "HOT", "FW", "Todos"];

  const { data } = useContext(ApiContext);
  const { idcSelected } = useIdc();
  const { selectValue } = useMensaje();

  const methods = useForm({
    defaultValues: {
      version: "Todos",
      version_0: "",
      version_1: "",
      version_2: "",
      version_3: "",
      empresa: "",
      internos: "Todos",
      internosInputs: [""],
      dispositivos: [],
      updates: [],
    },
  });

  const { handleSubmit } = methods;

  const onSubmit = (data, e) => {
    e.preventDefault(); // Evita la recarga de la página
    console.log("Datos enviados:", data);
  };

  return (
    <div
      className="consulta_busqueda_versionactiva"
      style={{ display: selectValue ? "block" : "none" }}
    >
      <FormProvider {...methods}>
        <form
          className="formulario_versionactiva formulario_general"
          id="form"
          onSubmit={handleSubmit(onSubmit)}
        >
          <VersionSelector
            displayStyle={selectValue === "VersionActiva" ? "none" : "block"}
          />
          <EmpresaSelector idcSelected={idcSelected} data={data} />
          <InternoSelector
            displayStyle={selectValue === "VersionActiva" ? "none" : "block"}
          />
          <ChechdispositivoSelector soluciones={soluciones} />
          <CheckupdateSelector updates={updates} />

          <button type="submit" className="button_enviar">
            CONSULTAR
          </button>
        </form>
      </FormProvider>
    </div>
  );
};

export default FormConsulta;
