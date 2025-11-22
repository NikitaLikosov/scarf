import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ScarfEditor from './App.tsx'
import { ColorContextProvider } from "./widgets/ColorPicker/ContextProvider"
import { PixelsContextProvider } from "./widgets/UploadImage/ContextProvider"

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ColorContextProvider>
      <PixelsContextProvider>
        <ScarfEditor />
      </PixelsContextProvider>
    </ColorContextProvider>
  </StrictMode>,
)
