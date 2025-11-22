import type { ReactNode, FC } from 'react'

import Help from './Help'
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import ColorPicker from './ColorPicker'
import UploadImage from './UploadImage'
import Download from './Download'
import ChoiseColors from "./ChoiseColors"

const Tools:FC = () => {
  return (
    <Card className="p-6 lg:w-80">
      <h2 className="mb-6 text-xl font-semibold">Инструменты</h2>
      <UploadImage/>
      <ColorPicker />
      <Download />
      <ChoiseColors/>
      <Help />
    </Card>
  )
}

export default Tools


