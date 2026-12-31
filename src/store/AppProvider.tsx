import { useState } from "react";
import AppContext from "./AppContext";

const AppProvider = (props: any) => {
  const [cart, setCart] = useState([]);

  return (
    <AppContext.Provider value={{ cart, setCart }}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppProvider;
