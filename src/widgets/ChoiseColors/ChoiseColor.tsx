import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Plus, ChevronDown, ChevronUp, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { YarnBall } from './YarnBall'
import { usePixels } from "../UploadImage"
import { useColor } from "../ColorPicker"
import { DEFAULT_COLOR } from '@/const'


const ChoiseColor = () =>  {
  const {pixels, setPixels} = usePixels()
  const { color:selectedColor } = useColor()
  const [colors, setColors] = useState<string[]>([DEFAULT_COLOR])
  useEffect(() => {
    const colors = new Set()
    pixels.forEach(el => el.forEach(el => colors.add(el)))
    setColors([...colors])
  }, [pixels])
  const [isExpanded, setIsExpanded] = useState(false)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)

  useEffect(() => {
    if (colors.includes(selectedColor)) {
      setEditingIndex(_ => colors.indexOf(selectedColor))
    }
  }, [selectedColor])
    
  const shouldCollapse = colors.length > 20

  const removeColor = (color: string) => {
    if (colors.length === 1) {
      return updateColor(color, DEFAULT_COLOR)
    }
    const neighborsColors = new Map() 
    for (let i = 0; i < pixels.length; i++) {
      for (let j = 0; j < pixels[i].length; j++) {
        if (color === pixels[i][j]) {
          [
            pixels?.[i + 1]?.[j + 1],
            pixels?.[i]?.[j + 1],
            pixels?.[i + 1]?.[j],
            pixels?.[i - 1]?.[j + 1],
            pixels?.[i + 1]?.[j - 1],
            pixels?.[i]?.[j - 1],
            pixels?.[i - 1]?.[j],
            pixels?.[i - 1]?.[j - 1],
          ].filter(el => el && el !== color).forEach((el) => neighborsColors.set(el, neighborsColors.has(el) ? neighborsColors.get(el) + 1 : 0))
        }
      }
    }

    const [mostFrequentNeighbor] = Array.from(neighborsColors.entries()).reduce(([maxNeighbor, maxVal], [neighbor, count]) => {
      return count > maxVal ? [neighbor, count] : [maxNeighbor, maxVal];
    }, [null, 0]);

    updateColor(color, mostFrequentNeighbor)
    if (colors[editingIndex] === color) {
      setEditingIndex(null)
    }
  }

  const updateColor = (oldColor: string, newColor: string) => {
    setPixels(pixels => {
      return pixels.map(el => el.map(el => el === oldColor ? newColor : el))
    })

    const newColors = [...colors]
    setColors(newColors.map(el => el === oldColor? newColor : el))
  }

  const displayedColors = shouldCollapse && !isExpanded ? colors.slice(0, 20) : colors

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Палитра цветов</h3>

        <div className="flex flex-wrap gap-4">
          {displayedColors.map((color, index) => (
            <div key={index} className="space-y-2 relative">
              <YarnBall
                color={color}
                onClick={() => setEditingIndex(editingIndex === index ? null : index)}
                isEditing={editingIndex === index}
              />
              <button
                className="absolute top-0 right-0 p-1 rounded hover:bg-gray-300 bg-gray-200"
                aria-label="Close"
                onClick={() => removeColor(color)}
              >
                <X className="w-3 h-3 text-gray-600" />
              </button>
              
              {editingIndex === index && (
                <div className="space-y-2 w-20">
                  <Input
                    type="color"
                    value={color}
                    onChange={(e) => updateColor(color, e.target.value)}
                    className="h-8 cursor-pointer"
                  />
                  <Input
                    type="text"
                    value={color}
                    onChange={(e) => updateColor(color, e.target.value)}
                    className="h-8 text-xs font-mono"
                    placeholder={DEFAULT_COLOR}
                  />
                </div>
              )}
            </div>
          ))}
        </div>

        {shouldCollapse && (
          <>
          <Button
            onClick={() => setIsExpanded(!isExpanded)}
            variant="ghost"
            className="w-full"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-4 w-4 mr-2" />
                Свернуть ({colors.length} цветов)
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4 mr-2" />
                Показать все ({colors.length} цветов)
              </>
            )}
          </Button>
        <div className="text-sm text-muted-foreground">
          Всего цветов: {colors.length}
        </div>
          </>
        )}

      </div>
    </Card>
  )
}

export default ChoiseColor
