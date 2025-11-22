import type {FC} from "react"
import { useColor } from './ContextProvider'
import { Pipette } from "lucide-react"
import { Button } from "@/components/ui/button"

const ColorPicker = () => {
const { color, isPipetteMode, setColor, setIsPipetteMode } = useColor()
  return (
              <div>
                <label className="mb-2 block text-sm font-medium">{"Выбранный цвет"}</label>
                <div className="flex gap-2">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="h-12 w-full cursor-pointer rounded-md border border-border"
                  />
                  <Button
                    onClick={() => setIsPipetteMode(!isPipetteMode)}
                    variant={isPipetteMode ? "default" : "outline"}
                    size="icon"
                    className="h-12 w-12 shrink-0"
                  >
                    <Pipette className="h-5 w-5" />
                  </Button>
                </div>
                <div className="mt-2 text-center text-sm font-mono text-muted-foreground">
                  {color.toUpperCase()}
                </div>
              </div>
  )
}

export default ColorPicker
