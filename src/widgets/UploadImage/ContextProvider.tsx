import { createContext, useContext, type FC, ReactNode, useState } from 'react';
import type { color } from "../../type"

export interface IPixelsState {
  pixels: color[][]
  setPixels: (color:color, x:number, y:number) => void
} 

const Context = createContext<IPixelsState>(null);

export const PixelsContextProvider:FC<{children: ReactNode}> = ({children}) => {
  const [pixels, setPixels] = useState<string[][]>([[]])
  return (
    <Context.Provider value={{
      pixels: pixels,
      setPixels: setPixels
    }}>
      {children}
    </Context.Provider>
  );
}

export const usePixels = () => useContext(Context)
