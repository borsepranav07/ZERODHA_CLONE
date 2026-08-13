import React, { createContext, useState } from "react";
import BuyActionWindow from "./BuyActionWindow";

const GeneralContext = createContext();

export const GeneralContextProvider = ({ children }) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStock, setSelectedStock] = useState("");

  const openBuyWindow = (stockName) => {
    setSelectedStock(stockName);
    setIsBuyWindowOpen(true);
  };

  const closeBuyWindow = () => {
    setSelectedStock("");
    setIsBuyWindowOpen(false);
  };

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow,
        closeBuyWindow,
      }}
    >
      {children}

      {isBuyWindowOpen && (
        <BuyActionWindow uid={selectedStock} />
      )}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;