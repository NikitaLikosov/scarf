import type {FC} from 'react'
import { Button } from "@/components/ui/button"
import { Download as DownloadLR } from "lucide-react"
import { usePixels } from "./UploadImage"
import { CANVAS_WIDTH, CANVAS_HEIGHT } from "@/const"


const Download:FC = () => {
  const {pixels, setPixels} = usePixels()

  const handleDownload = () => {
    const canvas = document.getElementById("board")
    const link = document.createElement("a")
    link.download = "scarf-pattern.png"
    link.href = canvas.toDataURL()
    link.click()
  }

  return <div>
    <Button onClick={handleDownload} className="w-full">
      <DownloadLR className="mr-2 h-4 w-4" />
      Скачать схему
    </Button>
  </div>
}

export default Download
