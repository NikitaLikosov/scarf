import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Upload, Pipette, Download } from "lucide-react"
import { Card } from './components/ui/card'

import Board from "./widgets/Board"
import Tools from './widgets/Tools'
import {CANVAS_WIDTH, CANVAS_HEIGHT, PIXEL_SIZE} from './const'


export default function ScarfEditor() {
  return (
   <div className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-4xl font-bold text-foreground">{"Редактор схемы шарфа"}</h1>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto]">
          <Board />
          <Tools/>
        </div>
      </div>
    </div>
  )
}
