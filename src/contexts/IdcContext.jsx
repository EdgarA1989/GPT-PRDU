import React, { createContext, useContext, useState } from "react";

const IdcContext = createContext();

export const IdcProvider = ({ children }) => {
  const [idcSelected, setIdcSelected] = useState("");

  return (
    <IdcContext.Provider value={{ idcSelected, setIdcSelected }}>
      {children}
    </IdcContext.Provider>
  );
};

export const useIdc = () => {
  const context = useContext(IdcContext);
  if (!context) {
    throw new Error("useIdc debe usarse dentro de un IdcProvider");
  }
  return context;
};
