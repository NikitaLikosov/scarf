
import type {FC} from 'react'
import { useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Upload } from "lucide-react"
import { usePixels } from './ContextProvider'
import {CANVAS_WIDTH, CANVAS_HEIGHT, PIXEL_SIZE} from '@/const'
import type { RGBColor, color } from '@/type'
import { Kmidle } from './utils'

const UploadImage:FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const {pixels, setPixels} = usePixels()

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.crossOrigin = "anonymous"
      img.onload = () => {
        // Create temporary canvas to resize image
        const tempCanvas = document.createElement("canvas")
        tempCanvas.width = CANVAS_WIDTH
        tempCanvas.height = CANVAS_HEIGHT
        const tempCtx = tempCanvas.getContext("2d")
        if (!tempCtx) return

        // Draw resized image
        tempCtx.drawImage(img, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

        // Extract pixel colors
        const imageData = tempCtx.getImageData(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)
        const newPixels: RGBColor[][] = []

        for (let y = 0; y < CANVAS_HEIGHT; y++) {
          const row: RGBColor[] = []
          for (let x = 0; x < CANVAS_WIDTH; x++) {
            const index = (y * CANVAS_WIDTH + x) * 4
            const r = imageData.data[index]
            const g = imageData.data[index + 1]
            const b = imageData.data[index + 2]
            row.push({R:r,G:g,B:b})
          }
          newPixels.push(row)
        }
        setPixels(Kmidle(newPixels))
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }
  return (
  <div>
    <label className="mb-2 block text-sm font-medium">{"Загрузить изображение"}</label>
    <input
      ref={fileInputRef}
      type="file"
      accept="image/*"
      onChange={handleImageUpload}
      className="hidden"
    />
    <Button onClick={() => fileInputRef.current?.click()} className="w-full" variant="outline">
      <Upload className="mr-2 h-4 w-4" />
      Выбрать файл
    </Button>
  </div>
)
}

export default UploadImage
