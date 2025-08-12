import React, { createContext, useState, useContext } from "react";

// Crear el contexto
const MensajeContext = createContext();

// Proveedor del contexto
export const MensajeProvider = ({ children }) => {
  const [selectValue, setSelectValue] = useState("");

  return (
    <MensajeContext.Provider value={{ selectValue, setSelectValue }}>
      {children}
    </MensajeContext.Provider>
  );
};

// Hook personalizado para consumir el contexto
export const useMensaje = () => useContext(MensajeContext);
