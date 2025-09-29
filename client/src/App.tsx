import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Routes/AppRoutes";
import type React from "react";
import { SocketProvider } from "./features/message/context/socketContext";



const App:React.FC = () => {

  return (
    <BrowserRouter  >
     <SocketProvider> 
      <AppRoutes />
      </SocketProvider>
    </BrowserRouter>
  );
};

export default App;
