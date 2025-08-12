import { Route, Routes } from "react-router-dom";
import "./App.css";

import SideBar from "./components/SideBar";
import BaseScreen from "./routes/BaseScreen";
import HomeScreen from "./routes/HomeScreen";
import { ApiProvider } from "./contexts/ApiContext";
import { IdcProvider } from "./contexts/IdcContext";

function App() {
  return (
    <>
      <ApiProvider>
        <IdcProvider>
          <div className="primer_contenedor">
            <main className="main_contenedor">
              <SideBar></SideBar>

              <Routes>
                <Route path="/" element={<HomeScreen></HomeScreen>}></Route>
                <Route path="/base" element={<BaseScreen></BaseScreen>}></Route>
              </Routes>
            </main>
          </div>
        </IdcProvider>
      </ApiProvider>
    </>
  );
}

export default App;
