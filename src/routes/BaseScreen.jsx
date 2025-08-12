import React from "react";
import FormIDC from "../components/FormIDC";
import "../styles/baseScreen.css";
import FormBD from "../components/FormBD";
import FormConsulta from "../components/FormConsulta";
import { MensajeProvider } from "../contexts/MensajeContext";

const BaseScreen = () => {
  return (
    <MensajeProvider>
      <div className="base_pantalla_principal">
        <FormIDC></FormIDC>
        <FormBD></FormBD>
        <FormConsulta></FormConsulta>
      </div>
    </MensajeProvider>
  );
};

export default BaseScreen;
