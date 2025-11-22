import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Card } from '@/components/ui/card'

import { useColor } from "./ColorPicker"
import { usePixels } from "./UploadImage"
import {CANVAS_WIDTH, CANVAS_HEIGHT, PIXEL_SIZE} from '@/const'

const Board = () => {
  const {pixels, setPixels} = usePixels()
  const { isPipetteMode, setIsPipetteMode, color:selectedColor, setColor } = useColor()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  // Initialize empty canvas
  useEffect(() => {
    const emptyPixels = Array(CANVAS_HEIGHT)
      .fill(null)
      .map(() => Array(CANVAS_WIDTH).fill("#FFFFFF"))
    setPixels(emptyPixels)
  }, [])

  // Draw pixels on canvas
  useEffect(() => {
    if (!canvasRef.current || pixels.length === 0) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")

    if (!ctx) return

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw each pixel
    pixels.forEach((row, y) => {
      row.forEach((color, x) => {
        ctx.fillStyle = color
        ctx.fillRect(x * PIXEL_SIZE, y * PIXEL_SIZE, PIXEL_SIZE, PIXEL_SIZE)
      })
    })

    // Draw grid
    ctx.strokeStyle = "#E0E0E0"
    ctx.lineWidth = 0.5
    for (let x = 0; x <= CANVAS_WIDTH; x++) {
      ctx.beginPath()
      ctx.moveTo(x * PIXEL_SIZE, 0)
      ctx.lineTo(x * PIXEL_SIZE, CANVAS_HEIGHT * PIXEL_SIZE)
      ctx.stroke()
    }
    for (let y = 0; y <= CANVAS_HEIGHT; y++) {
      ctx.beginPath()
      ctx.moveTo(0, y * PIXEL_SIZE)
      ctx.lineTo(CANVAS_WIDTH * PIXEL_SIZE, y * PIXEL_SIZE)
      ctx.stroke()
    }
  }, [pixels])


  const handleCanvasPaint = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = Math.floor((e.clientX - rect.left) / PIXEL_SIZE)
    const y = Math.floor((e.clientY - rect.top) / PIXEL_SIZE)

    if (x >= 0 && x < CANVAS_WIDTH && y >= 0 && y < CANVAS_HEIGHT) {
      if (isPipetteMode) {
        // Pipette mode: pick color
        setColor(pixels[y][x])
        setIsPipetteMode(false)
      } else {
        // Paint mode: change pixel color
        const newPixels = [...pixels]
        newPixels[y] = [...newPixels[y]]
        newPixels[y][x] = selectedColor
        setPixels(newPixels)
      }
    }
  }

  const [isDrawing, setIsDrawing] = useState(false);

  function onStartPaint(e: React.MouseEvent) {
    setIsDrawing(true);
  }

  function onStopPaint(e: React.MouseEvent) {
    setIsDrawing(false);
  }


  return (
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Схема {CANVAS_WIDTH}x{CANVAS_HEIGHT} пикселей</h2>
              <div className="text-sm text-muted-foreground">
                {isPipetteMode ? "Выберите цвет на схеме" : "Кликните для рисования"}
              </div>
            </div>
            <div className="overflow-auto rounded-lg border border-border bg-white p-4 flex justify-center">
              <canvas
                id="board"
                ref={canvasRef}
                width={CANVAS_WIDTH * PIXEL_SIZE}
                height={CANVAS_HEIGHT * PIXEL_SIZE}
                onMouseDown={onStartPaint}
                onMouseMove={handleCanvasPaint}
                onMouseUp={onStopPaint}
                onMouseLeave={onStopPaint} 
                className={isPipetteMode ? "cursor-crosshair" : "cursor-pointer"}
              />
            </div>
          </Card>
  ) 
}

export default Board
