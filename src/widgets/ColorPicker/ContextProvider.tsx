import { createContext, useContext, type FC, ReactNode, useState } from 'react';
import type { color } from "../../type"
import { DEFAULT_COLOR } from "@/const"

export interface IColorState {
  color: color
  setColor: (color:color) => void
  isPipetteMode: boolean
  setIsPipetteMode: (mode:boolean) => void
} 

const Context = createContext<IColorState>(null);

export const ColorContextProvider:FC<{children: ReactNode}> = ({children}) => {
  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLOR)
  const [isPipetteMode, setIsPipetteMode] = useState(false)
  return (
    <Context.Provider value={{
      color: selectedColor,
      setColor: setSelectedColor,
      isPipetteMode: isPipetteMode,
      setIsPipetteMode: setIsPipetteMode
    }}>
      {children}
    </Context.Provider>
  );
}

export const useColor = () => useContext(Context)
